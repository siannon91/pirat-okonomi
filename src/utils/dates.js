function formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

export function getToday() {
    return formatDate(new Date())
}

export function addDays(dateString, days) {
    const [year, month, day] = dateString.split('-').map(Number)
    const date = new Date(year, month - 1, day + days)
    return formatDate(date)
}

export function getDaysInMonth(monthId) {
    const [year, month] = monthId.split('-').map(Number)
    return new Date(year, month, 0).getDate()
}

export function getFirstDayOfNextMonth(dateString) {
    const [year, month] = dateString.split('-').map(Number)
    return formatDate(new Date(year, month, 1))
}
