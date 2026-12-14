export function getRecurringItems(movements, monthId) {
    return movements
        .filter((movement) => movement.recurring && !movement.adjustment && movement.date.slice(0, 7) === monthId)
        .map((movement) => ({ ...movement, day: Number(movement.date.slice(8, 10)) }))
}