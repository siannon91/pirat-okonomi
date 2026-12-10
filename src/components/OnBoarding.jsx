import { useState } from 'react'

function Onboarding({ onDone }) {
    const [nickname, setNickname] = useState('')
    const [goal, setGoal] = useState('')
    const [monthGoal, setMonthGoal] = useState('')
    const [startCard, setStartCard] = useState('')
    const [startCash, setStartCash] = useState('')
    const [startGems, setStartGems] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        if (nickname.trim() === '') return
        if (Number(goal) <= 0) return
        if (Number(monthGoal) <= 0) return
        onDone({
            nickname: nickname.trim(),
            goal: Number(goal),
            monthGoal: Number(monthGoal),
            startCard: Number(startCard),
            startCash: Number(startCash),
            startGems: Number(startGems),
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Velkommen, pirat!</h1>

            <label htmlFor="nickname">Velg piratnavnet ditt</label>
            <input
                id="nickname"
                type="text"
                required
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
            />

            <label htmlFor="goal">Det store byttet (hvor mye vil du spare i løpet av ett år?)</label>
            <input
                id="goal"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
            />

            <label htmlFor="monthGoal">Månedens mål (hvor mye vil du spare denne måneden?)</label>
            <input
                id="monthGoal"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={monthGoal}
                onChange={(event) => setMonthGoal(event.target.value)}
            />

            <label htmlFor="startCard">Dobloner på kortet nå</label>
            <input
                id="startCard"
                type="number"
                min="0.01"
                step="0.01"
                value={startCard}
                onChange={(event) => setStartCard(event.target.value)}
            />

            <label htmlFor="startCash">Gullbarrer i kontanter nå</label>
            <input
                id="startCash"
                type="number"
                min="0.01"
                step="0.01"
                value={startCash}
                onChange={(event) => setStartCash(event.target.value)}
            />

            <label htmlFor="startGems">Edelstener i nødfondet nå(valgfritt)</label>
            <input
                id="startGems"
                type="number"
                min="0"
                step="0.01"
                value={startGems}
                onChange={(event) => setStartGems(event.target.value)}
            />

            <button type="submit">Gå om bord</button>
        </form>
    )
}

export default Onboarding