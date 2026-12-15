import { useState } from 'react'

function MonthClosing({ monthId, expected, monthMovements, onConfirm }) {
    const [realCard, setRealCard] = useState('')
    const [realCash, setRealCash] = useState('')
    const [realGems, setRealGems] = useState('')

    function pickValue(text, fallback) {
        return text === '' ? fallback : Number(text)
    }

    function handleSubmit(event) {
        event.preventDefault()
        onConfirm({
            card: pickValue(realCard, expected.card),
            cash: pickValue(realCash, expected.cash),
            gems: pickValue(realGems, expected.gems),
        })
    }

    const accountNames = { card: 'Kort', cash: 'Kontanter', gems: 'Edelstener' }

    function getSign(movement) {
        if (movement.type === 'income') return '+'
        if (movement.type === 'expense') return '-'
        return '↔'
    }

    const income = monthMovements
        .filter((movement) => movement.type === 'income')
        .reduce((sum, movement) => sum + movement.amount, 0)
    const expenses = monthMovements
        .filter((movement) => movement.type === 'expense')
        .reduce((sum, movement) => sum + movement.amount, 0)
    const saved = income - expenses

    return (
        <form  className="screen" onSubmit={handleSubmit}>
            <h1>Månedens slutt</h1>
            <p>Måned: {monthId}</p>
            <h2>Oppsummering</h2>
            {monthMovements.length === 0 ? (
                <p>Ingen inntekter eller utgifter denne måneden.</p>
            ) : (
                <ul>
                    {monthMovements.map((movement) => (
                        <li key={movement.id}>
                            {movement.date} {getSign(movement)}{movement.amount} {accountNames[movement.account]} {movement.description}
                        </li>
                    ))}
                </ul>
            )}
            <p>Inntekter: {income.toFixed(2)}</p>
            <p>Utgifter: {expenses.toFixed(2)}</p>
            <p>Spart: {saved.toFixed(2)}</p>
            <p>
                Tid for å telle skatten! Skriv inn saldoen du har akkurat nå.
                La feltet stå tomt hvis saldoen stemmer med tallet som vises.
            </p>

            <div className="field">
                <label htmlFor="realCard">Dobloner</label>
                <input
                    id="realCard"
                    type="number"
                    step="0.01"
                    placeholder={expected.card.toFixed(2)}
                    value={realCard}
                    onChange={(event) => setRealCard(event.target.value)}
                />
            </div>

            <div className="field">
                <label htmlFor="realCash">Gullbarrer</label>
                <input
                    id="realCash"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder={expected.cash.toFixed(2)}
                    value={realCash}
                    onChange={(event) => setRealCash(event.target.value)}
                />
            </div>

            <div className="field">
                <label htmlFor="realGems">Edelstener</label>
                <input
                    id="realGems"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder={expected.gems.toFixed(2)}
                    value={realGems}
                    onChange={(event) => setRealGems(event.target.value)}
                />
            </div>

            <button type="submit">Bekreft</button>
        </form>
    )
}

export default MonthClosing