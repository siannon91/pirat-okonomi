import { useState } from 'react'

function Onboarding({ onDone }) {
    const [nickname, setNickname] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        if (nickname.trim() === '') return
        onDone(nickname.trim())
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
            <button type="submit">Gå om bord</button>
        </form>
    )
}

export default Onboarding