export function getResultMessage(info) {
    const { reached, promoted, level, rankName, addition, bottinoRemaining, jollyGoal, jollyRemaining, freeReached } = info

    if (!reached) {
        const lines = ['Skattekisten ble ikke helt full, men en god pirat gir aldri opp. Sett kursen på nytt og prøv igjen neste måned.']
        if (level !== 14) {
            lines.push(`Du beholder graden din: ${rankName}.`)
        }
        return { title: 'Stormen var for hard denne gangen', lines: lines }
    }

    if (promoted && level === 14) {
        return {
            title: 'Målet er nådd, og Jolly Roger-skatten er din!',
            lines: [
                `Du er forfremmet til ${rankName}!`,
                'Havet har reist seg i en episk storm, og navnet ditt henger på ettersøkt-plakaten.',
            ],
        }
    }

    if (promoted && level === 13) {
        return {
            title: 'Målet er nådd, og det store byttet er ditt!',
            lines: [
                `Du er forfremmet til ${rankName}!`,
                `Skipet har fått en ny del: ${addition}.`,
            ],
        }
    }

    if (promoted) {
        const lines = [
            'Skipet kom trygt i havn, og skattekisten er full. Mannskapet jubler for deg!',
            `Du er forfremmet til ${rankName}!`,
            `Skipet har fått en ny del: ${addition}.`,
        ]
        if (bottinoRemaining === 0 && !jollyGoal) {
            lines.push('Det store byttet er nådd! Neste måned kan du sikte høyere.')
        }
        return { title: 'Målet er nådd!', lines: lines }
    }


    if (level === 12) {
        return {
            title: 'Målet er nådd!',
            lines: [
                `Skipet kom trygt i havn. Du er Havets admiral, men det store byttet venter fortsatt: ${bottinoRemaining.toFixed(2)} gjenstår.`,
                'Hold kursen, så blir du konge over de sju hav!',
            ],
        }
    }

    if (level === 13 && jollyGoal) {
        return {
            title: 'Målet er nådd!',
            lines: [
                `Skipet kom trygt i havn. Jolly Roger-skatten venter: ${jollyRemaining.toFixed(2)} gjenstår.`,
                'Jakten fortsetter!',
            ],
        }
    }

    if (level === 13) {
        return {
            title: 'Målet er nådd!',
            lines: ['Du er konge over de sju hav, og det store byttet er i havn. Neste måned kan du sikte høyere.'],
        }
    }

    if (freeReached) {
        return {
            title: 'Ny skattejakt er nådd!',
            lines: [],
        }
    }

    return {
        title: 'Målet er nådd!',
        lines: ['Du er en levende legende. Skattekisten er full, og havet venter fortsatt!'],
    }
}