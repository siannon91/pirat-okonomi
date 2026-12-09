import { useState } from 'react'

function Onboarding({ onDone }) {
    const [nickname, setNickname] = useState('')
    const [goal, setGoal] = useState('')
    const [startCard, setStartCard] = useState('')
    const [startCash, setStartCash] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        if (nickname.trim() === '') return
        if (Number(goal) <= 0) return
        onDone({
            nickname: nickname.trim(),
            goal: Number(goal),
            startCard: Number(startCard),
            startCash: Number(startCash),
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Velkommen, pirat!</h1>

            <label htmlFor="nickname">Velg piratnavnet ditt</label>
            <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
            />

            <label htmlFor="goal">Det store byttet (hvor mye vil du spare?)</label>
            <input
                id="goal"
                type="number"
                min="0"
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
            />

            <label htmlFor="startCard">Dobloner på kortet nå</label>
            <input
                id="startCard"
                type="number"
                min="0"
                value={startCard}
                onChange={(event) => setStartCard(event.target.value)}
            />

            <label htmlFor="startCash">Gullbarrer i kontanter nå</label>
            <input
                id="startCash"
                type="number"
                min="0"
                value={startCash}
                onChange={(event) => setStartCash(event.target.value)}
            />

            <button type="submit">Gå om bord</button>
        </form>
    )
}

export default Onboarding