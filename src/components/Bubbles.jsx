const bubbles = [
    { x: 1, size: 16, duration: 14, delay: 0 },
    { x: 4, size: 24, duration: 18, delay: 5 },
    { x: 2, size: 12, duration: 11, delay: 9 },
    { x: 6, size: 20, duration: 16, delay: 13 },
    { x: 94, size: 20, duration: 15, delay: 2 },
    { x: 97, size: 12, duration: 12, delay: 7 },
    { x: 92, size: 24, duration: 19, delay: 10 },
    { x: 99, size: 16, duration: 13, delay: 15 },
    { x: 29, size: 10, duration: 9, delay: 3 },
    { x: 31, size: 28, duration: 22, delay: 8 },
    { x: 32, size: 8, duration: 10, delay: 14 },
    { x: 68, size: 14, duration: 10, delay: 6 },
    { x: 70, size: 8, duration: 8, delay: 1 },
    { x: 71, size: 28, duration: 24, delay: 11 },
]

function Bubbles() {
    return (
        <div className="bubbles" aria-hidden="true">
            {bubbles.map((bubble, index) => (
                <span
                    key={index}
                    className="bubble"
                    style={{
                        left: `${bubble.x}%`,
                        width: bubble.size,
                        height: bubble.size,
                        animationDuration: `${bubble.duration}s`,
                        animationDelay: `${bubble.delay}s`,
                    }}
                />
            ))}
        </div>
    )
}

export default Bubbles