import { getDaysInMonth } from '../utils/dates'

function PathMap({ monthId, today, selectedDate, onSelectDay }) {
    const daysCount = getDaysInMonth(monthId)
    const days = Array.from({ length: daysCount }, (_, index) => index + 1)
    const firstWeekday = new Date(Number(monthId.slice(0, 4)), Number(monthId.slice(5, 7)) - 1, 1).getDay()
    const emptyDays = Array.from({ length: (firstWeekday + 6) % 7 })

    function getDateString(day) {
        return `${monthId}-${String(day).padStart(2, '0')}`
    }

    function getDayClass(dateString) {
        let className = 'day'
        if (dateString < today) className += ' day-past'
        if (dateString === today) className += ' day-today'
        if (dateString === selectedDate) className += ' day-selected'
        return className
    }

    return (
        <section>
            <h2>Rutekart</h2>
            <div className="day-grid">
                {emptyDays.map((_, index) => <span key={`empty-${index}`} />)}
                {days.map((day) => {
                    const dateString = getDateString(day)
                    return (
                        <button
                            key={day}
                            type="button"
                            className={getDayClass(dateString)}
                            onClick={() => onSelectDay(dateString)}
                        >
                            {dateString === today && (
                                <img className="day-x" src={`${import.meta.env.BASE_URL}ui/icon-x.png`} alt="" />
                            )}
                            <span>{day}</span>
                        </button>
                    )
                })}
            </div>
            <p>Du er her: {today}</p>
            <p>Valgt dag: {selectedDate || 'Ingen'}</p>
        </section>
    )
}

export default PathMap