import { useState } from 'react'

function PortPreparation({ monthId, onConfirm }) {
    const [goal, setGoal] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        if (Number(goal) <= 0) return
        onConfirm(Number(goal))
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Forberedelse i havnen</h1>
            <p>Ny måned: {monthId}</p>

            <div className="field">
                <label htmlFor="monthGoal">Månedens mål</label>
                <input
                    id="monthGoal"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    placeholder="Beløp"
                    aria-describedby="monthGoal-hint"
                    value={goal}
                    onChange={(event) => setGoal(event.target.value)}
                />
                <small id="monthGoal-hint" className="hint">
                    Hvor mye vil du spare denne måneden?
                </small>
            </div>

            <button type="submit">Sett seil</button>
        </form>
    )
}

export default PortPreparation