import { getToday } from './dates'

export function createDemoData() {
    const profile = {
        nickname: 'Demo-pirat',
        goal: 65000,
        startCard: 20000,
        startCash: 1000,
        startGems: 10000,
    }
    const months = []
    const movements = []
    let nextId = 1

    const today = getToday()
    const year = Number(today.slice(0, 4))
    const monthIndex = Number(today.slice(5, 7)) - 1
    const closedMonths = 11 // per cambiare livello al pirata nella demo

    const items = [
        { type: 'income', day: 1, amount: 35000, description: 'Lønn', recurring: true, theme: 'merchant' },
        { type: 'expense', day: 3, amount: 900, description: 'Kollektivtransport', recurring: true },
        { type: 'expense', day: 5, amount: 12000, description: 'Husleie', recurring: true, theme: 'navy-ship' },
        { type: 'expense', day: 8, amount: 1200, description: 'Strøm', recurring: true, theme: 'ghost-ship' },
        { type: 'expense', day: 10, amount: 6500, description: 'Mat', recurring: false, theme: 'tavern' },
        { type: 'expense', day: 12, amount: 800, description: 'Mobil og internett', recurring: true },
        { type: 'expense', day: 15, amount: 4000, description: 'Fritid og restaurant', recurring: false, theme: 'sirens' },
        { type: 'expense', day: 20, amount: 4600, description: 'Klær og diverse', recurring: false, theme: 'kraken' },
    ]

    for (let number = 1; number <= closedMonths + 1; number++) {
        const date = new Date(year, monthIndex + number - (closedMonths + 1), 1)
        const monthId = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        const closed = number <= closedMonths

        const month = { id: monthId, goal: 5000, status: closed ? 'closed' : 'open' }
        if (closed) {
            month.savings = 5000
            month.reached = true
            month.resultSeen = true
            month.totalSavings = number * 5000
        }
        months.push(month)

        for (const item of items) {
            movements.push({
                id: nextId++, type: item.type, account: 'card', toAccount: null, theme: item.theme || '',
                recurring: item.recurring, date: `${monthId}-${String(item.day).padStart(2, '0')}`,
                amount: item.amount, description: item.description,
            })
        }
        if (!closed) {
            const extras = [
                { day: 18, amount: 1500, description: 'Bonus', theme: 'treasure-island' },
                { day: 22, amount: 800, description: 'Salg på nett', theme: 'parrot' },
            ]
            for (const extra of extras) {
                movements.push({
                    id: nextId++, type: 'income', account: 'card', toAccount: null, theme: extra.theme,
                    recurring: false, date: `${monthId}-${String(extra.day).padStart(2, '0')}`,
                    amount: extra.amount, description: extra.description,
                })
            }
        }

    }

    return { profile, months, movements, simDate: today }
}

const STORAGE_KEYS = [
    'pirat-okonomi-profile',
    'pirat-okonomi-movements',
    'pirat-okonomi-months',
    'pirat-okonomi-sim-date',
]

const BACKUP_KEY = 'pirat-okonomi-backup'

function saveBackup() {
    if (localStorage.getItem('pirat-okonomi-demo') === 'true') return
    if (!localStorage.getItem('pirat-okonomi-profile')) return
    const backup = {}
    for (const key of STORAGE_KEYS) {
        backup[key] = localStorage.getItem(key)
    }
    localStorage.setItem(BACKUP_KEY, JSON.stringify(backup))
}

export function saveDemoData() {
    saveBackup()
    const data = createDemoData()
    localStorage.setItem('pirat-okonomi-profile', JSON.stringify(data.profile))
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(data.movements))
    localStorage.setItem('pirat-okonomi-months', JSON.stringify(data.months))
    localStorage.setItem('pirat-okonomi-sim-date', data.simDate)
    localStorage.setItem('pirat-okonomi-demo', 'true')
    window.location.reload()
}

export function clearAllData() {
    for (const key of STORAGE_KEYS) {
        localStorage.removeItem(key)
        localStorage.removeItem(BACKUP_KEY)
    }
    localStorage.removeItem('pirat-okonomi-demo')
    window.location.reload()
}

export function hasBackup() {
    return localStorage.getItem(BACKUP_KEY) !== null
}

export function restoreBackup() {
    const backup = JSON.parse(localStorage.getItem(BACKUP_KEY))
    for (const key of STORAGE_KEYS) {
        if (backup[key] === null || backup[key] === undefined) {
            localStorage.removeItem(key)
        } else {
            localStorage.setItem(key, backup[key])
        }
    }
    localStorage.removeItem('pirat-okonomi-demo')
    localStorage.removeItem(BACKUP_KEY)
    window.location.reload()
}