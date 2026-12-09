import { useState, useEffect } from 'react'
import { themes, getThemeLabel } from '../data/themes'

function MovementsPanel({ movements, onAdd, onEdit, onDelete, today }) {
    const [type, setType] = useState('expense')
    const [account, setAccount] = useState('card')
    const [date, setDate] = useState(today)

    useEffect(() => {
        setDate(today)
    }, [today])

    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [theme, setTheme] = useState('kraken')

    function handleTypeChange(newType) {
        setType(newType)
        const firstTheme = themes.find((item) => item.type === newType)
        setTheme(firstTheme ? firstTheme.id : '')
    }

    function resetForm() {
        setEditingId(null)
        setType('expense')
        setAccount('card')
        setDate(today)
        setAmount('')
        setDescription('')
        setTheme('kraken')
    }

    function handleStartEdit(movement) {
        setEditingId(movement.id)
        setType(movement.type)
        setAccount(movement.account)
        setDate(movement.date)
        setAmount(String(movement.amount))
        setDescription(movement.description)
        setTheme(movement.theme || '')
    }

    function handleSubmit(event) {
        event.preventDefault()
        const cleanDescription = description.trim()
        const capitalized =
            cleanDescription.charAt(0).toUpperCase() + cleanDescription.slice(1)
        const movement = {
            id: editingId === null ? Date.now() : editingId,
            type: type,
            account: account,
            theme: type === 'transfer' ? null : theme,
            date: date,
            amount: Number(amount),
            description: capitalized,
        }
        if (editingId === null) {
            onAdd(movement)
            setAmount('')
            setDescription('')
        } else {
            onEdit(movement)
            resetForm()
        }

    }

    const accountNames = { card: 'Kort', cash: 'Kontanter' }

    return (
        <aside>
            <h2>Inntekter og utgifter</h2>

            <form onSubmit={handleSubmit}>
                <select value={type} onChange={(event) => handleTypeChange(event.target.value)}>
                    <option value="expense">Utgift</option>
                    <option value="income">Inntekt</option>
                    <option value="transfer">Overføring</option>
                </select>
                <select value={account} onChange={(event) => setAccount(event.target.value)}>
                    {type === 'transfer' ? (
                        <>
                            <option value="card">Kort → Kontanter</option>
                            <option value="cash">Kontanter → Kort</option>
                        </>
                    ) : (
                        <>
                            <option value="card">Kort (dobloner)</option>
                            <option value="cash">Kontanter (gullbarrer)</option>
                        </>
                    )}
                </select>
                {type !== 'transfer' && (
                    <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                        {themes
                            .filter((item) => item.type === type)
                            .map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.label}
                                </option>
                            ))}
                    </select>
                )}
                <input
                    type="date"
                    required
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                />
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
                <button type="submit">
                    {editingId === null ? 'Legg til' : 'Lagre endringer'}
                </button>
                {editingId !== null && (
                    <button type="button" onClick={resetForm}>
                        Avbryt
                    </button>
                )}
            </form>

            <ul>
                {movements.map((movement) => (
                    <li key={movement.id}>
                        {movement.date}{' '}
                        {movement.type === 'transfer'
                            ? `${accountNames[movement.account]} →
                                ${accountNames[movement.account === 'card' ? 'cash' : 'card']} ${movement.amount}`
                            : `${movement.type === 'expense' ? '-' :
                                '+'}${movement.amount} ${accountNames[movement.account]}`}{' '}
                        {getThemeLabel(movement.theme)}{' '}
                        {movement.description}{' '}
                        <button
                            type="button"
                            onClick={() => handleStartEdit(movement)}
                            title="Rediger"
                            aria-label="Rediger"
                        >
                            ✎
                        </button>{' '}
                        <button
                            type="button"
                            onClick={() => onDelete(movement.id)}
                            title="Slett"
                            aria-label="Slett"
                        >
                            ✘
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    )
}

export default MovementsPanel