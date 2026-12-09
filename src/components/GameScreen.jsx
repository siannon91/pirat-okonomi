function getSign(type) {
    if (type === 'expense') return '-'
    if (type === 'income') return '+'
    return '⇄'
}

function GameScreen({ card, cash, monthGoal, monthSavings }) {
    return (
        <section>
            <div>
                <p>Her kommer skipet</p>
            </div>
            <div>
                <p>Dobloner: {card.toFixed(2)}</p>
                <p>Gullbarrer: {cash.toFixed(2)}</p>
                {monthGoal !== null && (
                    <div>
                        <p>Månedens mål: {monthGoal.toFixed(2)} / {monthGoal.toFixed(2)}</p>
                        <progress value={Math.max(0, monthSavings)} max={monthGoal} />
                    </div>
                )} 
            </div>
        </section>
    )
}

export default GameScreen