export function calculateMonthSavings(movements, monthId, today) {
    let savings = 0

    for (const movement of movements) {
        if (movement.date.slice(0, 7) !== monthId) continue
        if (movement.date > today) continue

        if (movement.type === 'income') {
            savings = savings + movement.amount
        } else if (movement.type === 'expense') {
            savings = savings - movement.amount
        }
    }

    return savings
}

export function calculateTotalSavings(movements, startMonthId, today) {
    let savings = 0

    for (const movement of movements) {
        if (movement.date.slice(0, 7) < startMonthId) continue
        if (movement.date > today) continue

        if (movement.type === 'income') {
            savings = savings + movement.amount
        } else if (movement.type === 'expense') {
            savings = savings - movement.amount
        }
    }

    return savings
}