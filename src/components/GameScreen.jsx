function GameScreen({ card, cash }) {
    return (
        <section>
            <div>
                <p>Her kommer skipet</p>
            </div>
            <div>
                <p>Dobloner: {card}</p>
                <p>Gullbarrer: {cash}</p>
            </div>
        </section>
    )
}

export default GameScreen