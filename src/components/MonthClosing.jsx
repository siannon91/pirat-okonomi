import { useState } from 'react'

function MonthClosing({ monthId, expected, onConfirm }) {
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

    return (
        <form onSubmit={handleSubmit}>
            <h1>Månedens slutt</h1>
            <p>Måned: {monthId}</p>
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