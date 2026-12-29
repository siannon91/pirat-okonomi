import { useState, useEffect, useRef } from 'react'

function MusicPlayer() {
    const audioRef = useRef(null)
    const [volume, setVolume] = useState(() => Number(localStorage.getItem('pirat-okonomi-volume') ?? 0.01))
    const [muted, setMuted] = useState(() => localStorage.getItem('pirat-okonomi-muted') === 'true')

    useEffect(() => {
        audioRef.current.volume = volume
        audioRef.current.muted = muted
        localStorage.setItem('pirat-okonomi-volume', volume)
        localStorage.setItem('pirat-okonomi-muted', muted)
    }, [volume, muted])

    useEffect(() => {
        const audio = audioRef.current

        function start() {
            audio.play()
            document.removeEventListener('click', start)
        }

        audio.play().catch(() => {
            document.addEventListener('click', start)
        })

        return () => document.removeEventListener('click', start)
    }, [])

    return (
        <>
            <audio ref={audioRef} src={`${import.meta.env.BASE_URL}audio/musikk.mp3`} loop />
            <div className="sound-controls">
                <button
                    type="button"
                    onClick={() => setMuted(!muted)}
                    data-hint={muted ? 'Slå på lyd' : 'Slå av lyd'}
                    aria-label={muted ? 'Slå på lyd' : 'Slå av lyd'}
                >
                    <img src={`${import.meta.env.BASE_URL}ui/icon-sound-${muted ? 'off' : 'on'}.png`} alt="" />
                </button>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={(event) => setVolume(Number(event.target.value))}
                    aria-label="Volum"
                />
            </div>
        </>
    )
}

export default MusicPlayer