import { getSceneText, getAuraClass } from '../utils/scene'

function GameScreen({ card, cash, monthGoal, monthSavings, sceneMovement }) {
    return (
        <section>
            <div className={`ship-frame ${getAuraClass(sceneMovement)}`}>
                <p>Her kommer skipet</p>
                {sceneMovement && <p>{getSceneText(sceneMovement)}</p>}
            </div>
            <div>
                <p>Dobloner: {card.toFixed(2)}</p>
                <p>Gullbarrer: {cash.toFixed(2)}</p>
                {monthGoal !== null && (
                    <div>
                        <p>Månedens mål: {monthSavings.toFixed(2)} / {monthGoal.toFixed(2)}</p>
                        <progress value={Math.max(0, monthSavings)} max={monthGoal} />
                    </div>
                )} 
            </div>
        </section>
    )
}

export default GameScreen