function GameScreen({ card, cash }) {
    return (
        <section>
            <div>
                <p>Her kommer skipet</p>
            </div>
            <div>
                <p>Dobloner: {card.toFixed(2)}</p>
                <p>Gullbarrer: {cash.toFixed(2)}</p>
            </div>
        </section>
    )
}

export default GameScreen