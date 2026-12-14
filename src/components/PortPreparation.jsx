import { useState } from 'react'

function PortPreparation({ monthId, recurringItems = [], onConfirm }) {
    const [goal, setGoal] = useState('')
    const [items, setItems] = useState(recurringItems)

    function handleChangeItem(id, field, value) {
        setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
    }

    function handleRemoveItem(id) {
        setItems(items.filter((item) => item.id !== id))
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (Number(goal) <= 0) return
        onConfirm(Number(goal), items)
    }

    return (
        <form onSubmit={handleSubmit}>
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
                                    title="Fjern"
                                    aria-label="Fjern"
                                >
                                    ✘
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <button type="submit">Sett seil</button>
        </form>
    )
}

export default PortPreparation