import { useState } from 'react'

function Onboarding({ onDone, onBack }) {
    const [nickname, setNickname] = useState('')
    const [goal, setGoal] = useState('')
    const [startCard, setStartCard] = useState('')
    const [startCash, setStartCash] = useState('')
    const [startGems, setStartGems] = useState('')
    const [gender, setGender] = useState('male')

    function handleSubmit(event) {
        event.preventDefault()
        if (nickname.trim() === '') return
        if (Number(goal) <= 0) return
        onDone({
            nickname: nickname.trim(),
            goal: Number(goal),
            startCard: Number(startCard),
            startCash: Number(startCash),
            startGems: Number(startGems),
            gender: gender,
        })
    }

    return (
        <form className="papers-screen" onSubmit={handleSubmit}>
            <img className="papers-img" src={`${import.meta.env.BASE_URL}ui/papers.png`} alt="" />
            <div className="papers-content">
                <h1>Velkommen, pirat!</h1>

                <div className="gender-choice">
                    <p>Velg karakter</p>
                    {[['female', 'Kvinne'], ['male', 'Mann']].map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            className={gender === id ? 'gender-option gender-on' : 'gender-option'}
                            onClick={() => setGender(id)}
                            aria-pressed={gender === id}
                        >
                            <img src={`${import.meta.env.BASE_URL}avatars/${id}/avatar-00.png`} alt="" />
                        </button>
                    ))}
                </div>

                <div className="field">
                    <label htmlFor="nickname">Velg piratnavnet ditt</label>
                    <input
                        id="nickname"
                        type="text"
                        required
                        placeholder="Piratnavn"
                        value={nickname}
                        onChange={(event) => setNickname(event.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="goal">Det store byttet</label>
                    <input
                        id="goal"
                        type="number"
                        step="0.01"
                        required
                        placeholder="Beløp"
                        aria-describedby="goal-hint"
                        value={goal}
                        onChange={(event) => setGoal(event.target.value)}
                    />
                    <small id="goal-hint" className="hint">
                        Hvor mye vil du spare til sammen?
                    </small>
                </div>

                <p>Hvor mye har du akkurat nå?</p>

                <div className="field">
                    <label htmlFor="startCard">Dobloner</label>
                    <input
                        id="startCard"
                        type="number"
                        step="0.01"
                        placeholder="Hovedkontoen din"
                        aria-describedby="startCard-hint"
                        value={startCard}
                        onChange={(event) => setStartCard(event.target.value)}
                    />
                    <small id="startCard-hint" className="hint">
                        Hovedkontoen din, den du bruker til vanlige utgifter. Skriv saldoen du har akkurat nå.
                    </small>
                </div>

                <div className="field">
                    <label htmlFor="startCash">Gullbarrer</label>
                    <input
                        id="startCash"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Kontanter eller andre kontoer"
                        aria-describedby="startCash-hint"
                        value={startCash}
                        onChange={(event) => setStartCash(event.target.value)}
                    />
                    <small id="startCash-hint" className="hint">
                        Kontantene dine eller en annen konto du vil holde styr på. Kan stå tomt.
                    </small>
                </div>

                <div className="field">
                    <label htmlFor="startGems">Edelstener (valgfritt)</label>
                    <input
                        id="startGems"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Nødfondet eller andre kontoer"
                        aria-describedby="startGems-hint"
                        value={startGems}
                        onChange={(event) => setStartGems(event.target.value)}
                    />
                    <small id="startGems-hint" className="hint">
                        Penger du vil ha til side, for eksempel et nødfond eller en annen konto. Kan stå tomt.
                    </small>
                </div>
                <div className="form-buttons onbuttons">
                    <button type="submit">Gå om bord</button>
                    <button type="button" onClick={onBack}>Tilbake til intro</button>
                </div>
            </div>
        </form>
    )
}

export default Onboarding