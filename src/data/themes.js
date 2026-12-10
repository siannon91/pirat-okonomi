export const themes = [
    { id: 'kraken', type: 'expense', label: 'Krakenen', phrase: 'Krakenen angrep skipet ditt, og du betalte {beløp} for å reparere skaden.', },
    { id: 'sirens', type: 'expense', label: 'Sirenene', phrase: 'Sirenenes sang lokket deg, og {beløp} forsvant fra skatten din.', },
    { id: 'navy-ship', type: 'expense', label: 'Marineskipet', phrase: 'Marineskipet stoppet deg, og du betalte {beløp} i bestikkelse for å seile videre.', },
    { id: 'tavern', type: 'expense', label: 'Tavernen', phrase: 'Du tok en pause på tavernen og brukte {beløp}.', },
    { id: 'ghost-ship', type: 'expense', label: 'Spøkelsesskipet', phrase: 'Spøkelsesskipet la en forbannelse på deg, og du ofret {beløp} til spøkelsene for å bli kvitt den.', },

    { id: 'treasure-island', type: 'income', label: 'Skatteøya', phrase: 'Du gravde opp en skatt på øya, og {beløp} kom i kisten din.', },
    { id: 'merchant', type: 'income', label: 'Kjøpmannen fra Østen', phrase: 'Du solgte varer til kjøpmannen fra Østen og fikk {beløp}.', },
    { id: 'sea-god', type: 'income', label: 'Havgudens gunst', phrase: 'Havguden ga deg medvind, og du nådde havn før tiden: {beløp} i bonus.', },
    { id: 'wreck', type: 'income', label: 'Vraket', phrase: 'Du dykket ned til vraket og fant {beløp} i skattekisten.', },
    { id: 'parrot', type: 'income', label: 'Papegøyen', phrase: 'Papegøyen fløy inn med en gave: {beløp} til skatten din.', },
]

export function getThemeLabel(id) {
    const theme = themes.find((item) => item.id === id)
    return theme ? theme.label : ''
}