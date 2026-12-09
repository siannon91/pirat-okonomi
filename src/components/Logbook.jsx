function getSign(type) {
    if (type === 'expense') return '-'
    if (type === 'income') return '+'
    return '⇄'
}

function Logbook({ entries, selectedDate }) {
    return (
        <section>
            <h2>Loggbok</h2>
            {entries.length === 0 ? (
                <p>Ingen hendelsene ennå</p>
            ) : (
                <ul>
                    {entries.map((entry) => (
                        <li
                            key={entry.id}
                            className={entry.date === selectedDate ? 'entry-selected' : ''}                        
                        >
                            {entry.date.slice(8)}. {getSign(entry.type)}
                            {entry.amount} {entry.description}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Logbook