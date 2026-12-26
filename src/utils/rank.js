import { ranks } from '../data/ranks'

export function getLevel(months, goal, jollyGoal) {
    let level = 0
    for (const month of months) {
        if (!month.reached) continue
        if (level < 12) {
            level = level + 1
        } else if (level === 12 && month.totalSavings >= goal) {
            level = 13
        } else if (level === 13 && jollyGoal && month.totalSavings >= jollyGoal) {
            level = 14
        }
    }
    return level
}

export function getRank(level, gender) {
    const rank = ranks[level]
    if (gender === 'female' && rank.femaleName) {
        return { ...rank, name: rank.femaleName }
    }
    return rank
}