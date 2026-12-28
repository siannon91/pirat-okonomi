import { useState, useEffect } from 'react'
import MusicPlayer from './components/MusicPlayer'

function HintLayer() {
    const [hint, setHint] = useState(null)

    useEffect(() => {
        function handleOver(event) {
            const element = event.target.closest('[data-hint]')
            if (!element || !element.dataset.hint) {
                setHint(null)
                return
            }
            const rect = element.getBoundingClientRect()
            setHint({
                text: element.dataset.hint,
                x: rect.left + rect.width / 2,
                y: rect.top - 8,
            })
        }
        document.addEventListener('mouseover', handleOver)
        return () => document.removeEventListener('mouseover', handleOver)
    }, [])

    if (!hint) return null

    return (
        <div className="theme-bubble hint-bubble" style={{ left: hint.x, top: hint.y }}>
            <span>{hint.text}</span>
        </div>
    )
}

export default HintLayer