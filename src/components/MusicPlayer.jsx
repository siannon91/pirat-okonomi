import { useEffect, useRef } from 'react'

function MusicPlayer() {
    const audioRef = useRef(null)

    useEffect(() => {
        const audio = audioRef.current
        audio.volume = 0.3

        function start() {
            audio.play()
            document.removeEventListener('click', start)
        }

        audio.play().catch(() => {
            document.addEventListener('click', start)
        })

        return () => document.removeEventListener('click', start)
    }, [])

    return <audio ref={audioRef} src={`${import.meta.env.BASE_URL}audio/musikk.mp3`} loop />
}

export default MusicPlayer