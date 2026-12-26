import { useState, useEffect, useRef } from 'react'

function MonthClosing({ monthId, expected, monthMovements, onConfirm }) {
    const [realCard, setRealCard] = useState('')
    const [realCash, setRealCash] = useState('')
    const [realGems, setRealGems] = useState('')
    const [showList, setShowList] = useState(false)
    const listRef = useRef(null)

    useEffect(() => {
        function handleClick(event) {
            if (listRef.current && !listRef.current.contains(event.target)) {
                setShowList(false)
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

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

    const accountNames = { card: 'Dobloner', cash: 'Gullbarrer', gems: 'Edelstener' }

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
        <form className="ledger-screen" onSubmit={handleSubmit}>
            <img className="ledger-img" src={`${import.meta.env.BASE_URL}ui/ledger.png`} alt="" />
            <div className="ledger-content">
                <h1>Månedens slutt</h1>
                <p>Måned: {monthId}</p>
                <div className="dropdown" ref={listRef}>
                    <button type="button" className="link-button" onClick={() => setShowList(!showList)}>
                        {showList ? 'Skjul oppsummering' : 'Se oppsummering'}
                    </button>
                    {showList && (
                        monthMovements.length === 0 ? (
                            <p className="dropdown-panel">Ingen inntekter eller utgifter denne måneden.</p>
                        ) : (
                            <ul className="dropdown-panel">
                                {monthMovements.map((movement) => (
                                    <li key={movement.id}>
                                        {movement.date} {getSign(movement)}{movement.amount} {accountNames[movement.account]} {movement.description}
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                </div>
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
            </div>
        </form>
    )
}

export default MonthClosing