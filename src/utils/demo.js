export function createDemoData() {
    const profile = {
        nickname: 'Demo-pirat',
        goal: 13000,
        startCard: 2000,
        startCash: 300,
        startGems: 1000,
    }
    const months = []
    const movements = []
    let nextId = 1

    for (let number = 1; number <= 12; number++) {
        const monthId = `2026-${String(number).padStart(2, '0')}`
        const closed = number <= 11

        const month = { id: monthId, goal: 1000, status: closed ? 'closed' : 'open' }
        if (closed) {
            month.savings = 1000
            month.reached = true
            month.resultSeen = true
            month.totalSavings = number * 1000
        }
        months.push(month)

        movements.push({
            id: nextId++, type: 'income', account: 'card', toAccount: null, theme: '',
            recurring: true, date: `${monthId}-01`, amount: 3000, description: 'Lønn',
        })
        movements.push({
            id: nextId++, type: 'expense', account: 'card', toAccount: null, theme: '',
            recurring: true, date: `${monthId}-05`, amount: 1500, description: 'Husleie',
        })
        if (closed) {
            movements.push({
                id: nextId++, type: 'expense', account: 'card', toAccount: null, theme: '',
                recurring: false, date: `${monthId}-10`, amount: 500, description: 'Mat',
            })
        }
    }

    return { profile, months, movements, simDate: '2026-12-05' }
}

const STORAGE_KEYS = [
    'pirat-okonomi-profile',
    'pirat-okonomi-movements',
    'pirat-okonomi-months',
    'pirat-okonomi-sim-date',
]

export function saveDemoData() {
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
    }
    localStorage.removeItem('pirat-okonomi-demo')
    window.location.reload()
}