import { useState, useEffect } from 'react'
import { themes, getThemeLabel } from '../data/themes'
import { getTransferTarget } from '../utils/balances'
import { getOverdrawError, isMonthClosed } from '../utils/validation'
import Dialog from './Dialog'
import { calculateBalance } from '../utils/balances'
import { useConfirm } from './ConfirmProvider'

function MovementsPanel({ movements, onAdd, onEdit, onDelete, today, startBalances, months }) {
    const [type, setType] = useState('expense')
    const [account, setAccount] = useState('card')
    const [direction, setDirection] = useState('card>cash')
    const [date, setDate] = useState(today)
    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [theme, setTheme] = useState('')
    const [formError, setFormError] = useState('')
    const [recurring, setRecurring] = useState(false)
    const [selectedId, setSelectedId] = useState(null)
    const [bubble, setBubble] = useState(null)
    const [forecastOpen, setForecastOpen] = useState(false)
    const confirm = useConfirm()

    useEffect(() => {
        setDate(today)
    }, [today])

    const accountNames = { card: 'Kort', cash: 'Kontanter', gems: 'Edelstener' }

    const accountIcons = { card: 'icon-card.png', cash: 'icon-cash.png', gems: 'icon-gems.png' }

    function accountIcon(id) {
        return `${import.meta.env.BASE_URL}ui/${accountIcons[id]}`
    }

    const monthStart = `${today.slice(0, 7)}-01`
    const lastDay = new Date(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 0).getDate()
    const monthEnd = `${today.slice(0, 7)}-${String(lastDay).padStart(2, '0')}`
    const forecast = {
        card: calculateBalance(startBalances.card, movements, 'card', monthEnd),
        cash: calculateBalance(startBalances.cash, movements, 'cash', monthEnd),
        gems: calculateBalance(startBalances.gems, movements, 'gems', monthEnd),
    }

    function handleTypeChange(newType) {
        setType(newType)
        setTheme('')
    }

    function resetForm() {
        setEditingId(null)
        setType('expense')
        setAccount('card')
        setDirection('card>cash')
        setDate(today)
        setAmount('')
        setDescription('')
        setTheme('')
        setFormError('')
        setRecurring(false)
    }

    function handleStartEdit(movement) {
        setFormError('')
        setEditingId(movement.id)
        setType(movement.type)
        setDate(movement.date)
        setAmount(String(movement.amount))
        setDescription(movement.description)
        setTheme(movement.theme || '')
        if (movement.type === 'transfer') {
            setDirection(`${movement.account}>${getTransferTarget(movement)}`)
        } else {
            setAccount(movement.account)
        }
        setRecurring(movement.recurring === true)
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setFormError('')
        const cleanDescription = description.trim()
        const capitalized =
            cleanDescription.charAt(0).toUpperCase() + cleanDescription.slice(1)
        const [from, to] = direction.split('>')
        const movement = {
            id: editingId === null ? Date.now() : editingId,
            type: type,
            account: type === 'transfer' ? from : account,
            toAccount: type === 'transfer' ? to : null,
            theme: type === 'transfer' ? null : theme,
            date: date,
            amount: Number(amount),
            description: capitalized,
            recurring: recurring,
        }

        if (isMonthClosed(date, months)) {
            setFormError('Denne måneden er lukket')
            return
        }

        const error = getOverdrawError(movement, movements, startBalances)
        if (error) {
            setFormError(error)
            return
        }

        if (type === 'transfer' && from === 'gems') {
            const confirmed = await confirm('Er du sikker på at du vil bruke edelstenene dine (annen konto eller nødfond)?')
            if (!confirmed) return
        }

        if (editingId === null) {
            onAdd(movement)
            setAmount('')
            setDescription('')
            setRecurring(false)
            setTheme('')
        } else {
            onEdit(movement)
            resetForm()
        }
    }

    return (
        <aside>
            <div className="sign">
                <img className="sign-img" src={`${import.meta.env.BASE_URL}ui/sign.png`} alt="" />
                <h2 className="sign-title">Inntekter og utgifter</h2>
            </div>

            <div className="board">
                <img className="board-img" src={`${import.meta.env.BASE_URL}ui/board.png`} alt="" />
                <form className="board-form" onSubmit={handleSubmit}>

                    <select value={type} onChange={(event) => handleTypeChange(event.target.value)}>
                        <option value="expense">Utgift</option>
                        <option value="income">Inntekt</option>
                        <option value="transfer">Overføring</option>
                    </select>

                    {type === 'transfer' ? (
                        <select value={direction} onChange={(event) => setDirection(event.target.value)}>
                            <option value="card>cash">Dobloner → Gullbarrer</option>
                            <option value="cash>card">Gullbarrer → Dobloner</option>
                            <option value="card>gems">Dobloner → Edelstener</option>
                            <option value="gems>card">Edelstener → Dobloner</option>
                        </select>
                    ) : (
                        <select value={account} onChange={(event) => setAccount(event.target.value)}>
                            <option value="card">Dobloner (Kort)</option>
                            <option value="cash">Gullbarrer (Kontanter)</option>
                        </select>
                    )}

                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        required
                        placeholder="Beløp"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                    />

                    {type !== 'transfer' && (
                        <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                            <option value="">Tema (valgfritt)</option>
                            {themes
                                .filter((item) => item.type === type)
                                .map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.label}
                                    </option>
                                ))}
                        </select>
                    )}

                    {type === 'transfer' && <div />}

                    <input
                        type="date"
                        required
                        min={monthStart}
                        max={monthEnd}
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                    />

                    <button
                        type="button"
                        className={`pin-button ${recurring ? 'pin-on' : ''}`}
                        onClick={() => setRecurring(!recurring)}
                        data-hint="Gjentas hver måned"
                        aria-label="Gjentas hver måned"
                        aria-pressed={recurring}
                    >
                        <img className="icon" src={`${import.meta.env.BASE_URL}ui/icon-pin.png`} alt="" />
                    </button>

                    <input
                        type="text"
                        placeholder="Beskrivelse (valgfritt)"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                    />


                    <div className="form-buttons">
                        <button type="submit">
                            {editingId === null ? 'Legg til' : 'Lagre'}
                        </button>
                        {editingId !== null && (
                            <button type="button" onClick={resetForm}>
                                Avbryt
                            </button>
                        )}
                    </div>


                    {formError && <p role="alert">{formError}</p>}
                </form>

                <ul
                    className="board-list"
                    onScroll={() => setBubble(null)}
                >
                    {movements
                        .filter((movement) => movement.date.slice(0, 7) >= today.slice(0, 7))
                        .map((movement) => (
                            <li
                                key={movement.id}
                                className={selectedId === movement.id ? 'entry-active' : ''}
                                onClick={() => setSelectedId(selectedId === movement.id ? null : movement.id)}
                                onMouseEnter={(event) => {
                                    if (movement.theme) {
                                        const rect = event.currentTarget.getBoundingClientRect()
                                        setBubble({ theme: movement.theme, x: rect.left + rect.width / 2, y: rect.top - 8 })
                                    }
                                }}
                                onMouseLeave={() => setBubble(null)}
                            >
                                <div className="entry-main">
                                    <div className="entry-top">
                                        <span>{movement.date.slice(8, 10)}/{movement.date.slice(5, 7)}</span>
                                        {movement.type === 'transfer' ? (
                                            <>
                                                <img className="account-icon" src={accountIcon(movement.account)} alt={accountNames[movement.account]} />
                                                <span>→</span>
                                                <img className="account-icon" src={accountIcon(getTransferTarget(movement))} alt={accountNames[getTransferTarget(movement)]} />
                                                <span>{movement.amount}</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className={movement.type === 'expense' ? 'amount-out' : 'amount-in'}>
                                                    {movement.type === 'expense' ? '-' : '+'}{movement.amount}
                                                </span>
                                                <img className="account-icon" src={accountIcon(movement.account)} alt={accountNames[movement.account]} />
                                            </>
                                        )}
                                    </div>
                                    <div className={`entry-description ${movement.theme ? 'has-theme' : ''}`}>
                                        {movement.description}
                                    </div>
                                </div>
                                <div className="entry-icons">
                                    {movement.recurring && (
                                        <>
                                            <span role="img" aria-label="Gjentas hver måned" data-hint="Gjentas hver måned">
                                                <img className="icon" src={`${import.meta.env.BASE_URL}ui/icon-pin.png`} alt="pin" />
                                            </span>{' '}
                                        </>
                                    )}

                                    {selectedId === movement.id && !isMonthClosed(movement.date, months) && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => handleStartEdit(movement)}
                                                data-hint="Rediger"
                                                aria-label="Rediger"
                                            >
                                                <img className="icon" src={`${import.meta.env.BASE_URL}ui/icon-quill.png`} alt="fjær" />
                                            </button>{' '}
                                            <button
                                                type="button"
                                                onClick={() => onDelete(movement.id)}
                                                data-hint="Slett"
                                                aria-label="Slett"
                                            >
                                                <img className="icon" src={`${import.meta.env.BASE_URL}ui/icon-x.png`} alt="X" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </li>
                        ))}
                </ul>
                <button
                    type="button"
                    className="forecast-button"
                    data-hint="Prognose for månedens slutt"
                    onClick={() => setForecastOpen(true)}
                >
                    <img className="icon" src={`${import.meta.env.BASE_URL}ui/icon-spyglass.png`} alt="Prognose" />
                </button>
            </div>
            {bubble && (
                <div className="theme-bubble" style={{ left: bubble.x, top: bubble.y }}>
                    <img src={`${import.meta.env.BASE_URL}themes/${bubble.theme}.jpg`} alt="" />
                    <span>{getThemeLabel(bubble.theme)}</span>
                </div>
            )}
            {forecastOpen && (
                <Dialog title="Prognose for månedens slutt" onClose={() => setForecastOpen(false)}>
                    {[['card', 'Dobloner'], ['cash', 'Gullbarrer'], ['gems', 'Edelstener']].map(([id, name]) => (
                        <p className="forecast-row" key={id}>
                            <img className="forecast-icon" src={`${import.meta.env.BASE_URL}ui/${accountIcons[id]}`} alt="" />
                            <span>{forecast[id].toFixed(2)}</span>
                            <span>{name}</span>
                        </p>
                    ))}
                    <p className="dialog-note">Dette er et estimat basert på bevegelsene du har lagt inn.</p>
                    <button type="button" onClick={() => setForecastOpen(false)}>Lukk</button>
                </Dialog>
            )}
        </aside>
    )
}

export default MovementsPanel