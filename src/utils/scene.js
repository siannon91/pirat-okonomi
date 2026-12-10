import { themes } from '../data/themes'
import { getTransferTarget } from './balances'

export const SHIP_ONLY_TIME = 5000
export const SCENE_TIME = 6000

const currencyNames = { card: 'dobloner', cash: 'gullbarrer', gems: 'edelstener' }
const accountNames = { card: 'Kort', cash: 'Kontanter', gems: 'Edelstener' }

function findTheme(movement) {
    return themes.find((item) => item.id === movement.theme)
}

function formatAmount(movement) {
    return `${movement.amount.toFixed(2)} ${currencyNames[movement.account]}`
}

export function getSceneText(movement) {
    if (movement.type === 'transfer') {
        const from = accountNames[movement.account]
        const to = accountNames[getTransferTarget(movement)]
        return `${movement.amount.toFixed(2)} flyttet fra ${from} til ${to}`
    }

    const theme = findTheme(movement)
    if (theme) {
        return theme.phrase.replace('{beløp}', formatAmount(movement))
    }

    const sign = movement.type === 'income' ? '+' : '-'
    return `${sign}${formatAmount(movement)}`
}

export function getAuraClass(movement) {
    if (!movement) return ''
    if (movement.type === 'transfer') return 'aura-gold'
    return movement.type === 'income' ? 'aura-green' : 'aura-red'
}