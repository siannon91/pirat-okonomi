import { useState } from 'react'

function MovementsPanel({ movements, onAdd }) {
    const [type, setType] = useState('expense')
    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        onAdd({
            id: Date.now(),
            type: type,
            amount: Number(amount),
            description: description.trim(),
        })
        setAmount('')
        setDescription('')
    }

    return (
        <aside>
            <h2>Inntekter og utgifter</h2>

            <form onSubmit={handleSubmit}>
                <select value={type} onChange={(event) => setType(event.target.value)}>
                    <option value="expense">Utgift</option>
                    <option value="income">Inntekt</option>
                </select>
                <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    placeholder="Beløp"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                />
                <input
                    type="text"
                    placeholder="Beskrivelse"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
                <button type="submit">Legg til</button>
            </form>

            <ul>
                {movements.map((movement) => (
                    <li key={movement.id}>
                        {movement.type === 'expense' ? '-' : '+'}
                        {movement.amount} {movement.description}
                    </li>
                ))}
            </ul>
        </aside>
    )
}

export default MovementsPanel