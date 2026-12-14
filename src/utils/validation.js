import { calculateBalance } from './balances'

const currencyNames = { cash: 'gullbarrer', gems: 'edelstener' }

export function getOverdrawError(movement, movements, startBalances) {
    if (movement.type === 'income') return ''
    if (movement.account !== 'cash' && movement.account !== 'gems') return ''

    const others = movements.filter((item) => item.id !== movement.id)
    const available = calculateBalance(
        startBalances[movement.account],
        others,
        movement.account,
        movement.date
    )

    if (movement.amount > available + 0.001) {
        const shown = Math.max(0, available).toFixed(2)
        return `Du har bare ${shown} ${currencyNames[movement.account]} tilgjengelig.`
    }

    return ''
}

export function isMonthClosed(date, months) {
    const monthId = date.slice(0, 7)
    return months.some((month) => month.id === monthId && month.status === 'closed')
}