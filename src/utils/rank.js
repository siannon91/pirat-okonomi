import { ranks } from '../data/ranks'

export function getLevel(months) {
    const reached = months.filter((month) => month.reached).length
    return Math.min(reached, ranks.length - 1)
}

export function getRank(level) {
    return ranks[level]
}