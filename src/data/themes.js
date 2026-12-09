export const themes = [
    { id: 'kraken', type: 'expense', label: 'Krakenen (faste utgifter)' },
    { id: 'sirens', type: 'expense', label: 'Sirenene (lyst og moro)' },
    { id: 'storm', type: 'expense', label: 'Stormen (uforutsett)' },
    { id: 'kings-ship', type: 'expense', label: 'Kongens skip (skatt og regninger)' },
    { id: 'tavern', type: 'expense', label: 'Tavernen (mat og hverdag)' },
    { id: 'ghost-ship', type: 'expense', label: 'Spøkelsesskipet (annet)' },
    { id: 'treasure-island', type: 'income', label: 'Skatteøya (lønn)' },
    { id: 'merchant', type: 'income', label: 'Kjøpmannen fra Østen (salg og refusjon)' },
    { id: 'sea-god', type: 'income', label: 'Havgudens gunst (bonus)' },
    { id: 'bottle', type: 'income', label: 'Flaskepost (gaver og småting)' },
    { id: 'rum-barrel', type: 'income', label: 'Romtønne (annet)' },
]

export function getThemeLabel(id) {
    const theme = themes.find((item) => item.id === id)
    return theme ? theme.label : ''
}