import { useState } from 'react'
import { useConfirm } from './ConfirmProvider'

function PortPreparation({ monthId, recurringItems = [], canSetJolly = false, canSetFree = false, canEditGoal = false, bigGoal = 0, savedSoFar = 0, onConfirm }) {
    const [goal, setGoal] = useState('')
    const [items, setItems] = useState(recurringItems)
    const [jolly, setJolly] = useState('')
    const [jollyError, setJollyError] = useState('')
    const [free, setFree] = useState('')
    const [freeError, setFreeError] = useState('')
    const [newBigGoal, setNewBigGoal] = useState(bigGoal ? String(bigGoal) : '')
    const [goalError, setGoalError] = useState('')
    const confirm = useConfirm()


    function handleChangeItem(id, field, value) {
        setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
    }

    function handleRemoveItem(id) {
        setItems(items.filter((item) => item.id !== id))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setGoalError('')
        setJollyError('')
        setFreeError('')

        if (canEditGoal && Number(newBigGoal) <= savedSoFar) {
            setGoalError('Målet må være høyere enn det du har spart til nå.')
            return
        }
        if (jolly !== '' && Number(jolly) <= 0) {
            setJollyError('Beløpet må være større enn 0.')
            return
        }
        if (free !== '' && Number(free) <= 0) {
            setFreeError('Beløpet må være større enn 0.')
            return
        }
        if (jolly !== '' && !(await confirm(`Vil du sette seil for å erobre Jolly Roger-skatten og få ${jolly} til?`))) {
            return
        }
        onConfirm(
            Number(goal),
            items,
            jolly === '' ? null : Math.round((savedSoFar + Number(jolly)) * 100) / 100,
            canEditGoal ? Number(newBigGoal) : null,
            free === '' ? null : Math.round((savedSoFar + Number(free)) * 100) / 100
        )
    }

    return (
        <form className="ledger-screen" onSubmit={handleSubmit}>
            <img className="ledger-img" src={`${import.meta.env.BASE_URL}ui/ledger.png`} alt="" />
            <div className="ledger-content ledger-scroll">
                <h1>Forberedelse i havnen</h1>
                <p>Ny måned: {monthId}</p>

                <div className="field">
                    <label htmlFor="monthGoal">Månedens mål</label>
                    <input
                        id="monthGoal"
                        type="number"
                        min="0.01"
                        step="0.01"
                        required
                        placeholder="Beløp"
                        aria-describedby="monthGoal-hint"
                        value={goal}
                        onChange={(event) => setGoal(event.target.value)}
                    />
                    <small id="monthGoal-hint" className="hint">
                        Hvor mye vil du spare denne måneden?
                    </small>
                </div>

                {canEditGoal && (
                    <div className="field">
                        <label htmlFor="bigGoal">Det store byttet</label>
                        <input
                            id="bigGoal"
                            type="number"
                            step="0.01"
                            required
                            placeholder="Beløp"
                            aria-describedby="bigGoal-hint"
                            value={newBigGoal}
                            onChange={(event) => setNewBigGoal(event.target.value)}
                        />
                        <small id="bigGoal-hint" className="hint">
                            Hvor mye vil du spare til sammen? Du kan endre målet til du har nådd det.
                        </small>
                        {goalError && <p>{goalError}</p>}
                    </div>
                )}

                {canSetJolly && (
                    <div>
                        <label>
                            <p>I skattekisten din ligger det {savedSoFar}. Vil du sikte høyere og nå et nytt mål? Skriv hvor mye mer du vil spare. (valgfritt)</p>
                            <input
                                type="number"
                                value={jolly}
                                onChange={(e) => setJolly(e.target.value)}
                            />
                        </label>
                        {jollyError && <p>{jollyError}</p>}
                    </div>
                )}

                {canSetFree && (
                    <div>
                        <label>
                            <p>Du er en legende! I skattekisten din ligger det {savedSoFar}. Vil du starte en ny skattejakt? Skriv hvor mye mer du vil spare. (valgfritt)</p>
                            <input
                                type="number"
                                value={free}
                                onChange={(e) => setFree(e.target.value)}
                            />
                        </label>
                        {freeError && <p>{freeError}</p>}
                    </div>
                )}

                {items.length > 0 && (
                    <div>
                        <h2>Faste poster</h2>
                        <ul>
                            {items.map((item) => (
                                <li key={item.id}>
                                    <span>{item.description}</span>{' '}
                                    <label>
                                        Dag{' '}
                                        <input
                                            type="number"
                                            min="1"
                                            max="31"
                                            value={item.day}
                                            onChange={(event) => handleChangeItem(item.id, 'day', event.target.value)}
                                        />
                                    </label>{' '}
                                    <label>
                                        Beløp{' '}
                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={item.amount}
                                            onChange={(event) => handleChangeItem(item.id, 'amount', event.target.value)}
                                        />
                                    </label>{' '}
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveItem(item.id)}
                                        data-hint="Fjern"
                                        aria-label="Fjern"
                                    >
                                        ✘
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <button className="seilbutton" type="submit">Sett seil</button>
            </div>
        </form>
    )
}

export default PortPreparation