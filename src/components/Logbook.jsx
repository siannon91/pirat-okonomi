function getSign(type) {
    if (type === 'expense') return '-'
    if (type === 'income') return '+'
    return '⇄'
}

function Logbook({ entries, selectedDate, onSelectEntry }) {
    return (
        <section>
            <h2>Loggbok</h2>
            <p>{selectedDate || 'Historikk til i dag'}</p>
            {entries.length === 0 ? (
                <p>Ingen hendelser</p>
            ) : (
                <ul>
                    {entries.map((entry) => (
                        <li key={entry.id}>
                            <button type="button" onClick={() => onSelectEntry(entry.id)}>
                                {entry.date.slice(8)}. {getSign(entry.type)}
                                {entry.amount} {entry.description}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Logbook