import { useState, useEffect } from 'react'
import { getSceneText, getAuraClass, SHIP_ONLY_TIME, SCENE_TIME } from '../utils/scene'
import Dialog from './Dialog'

function GameScreen({ card, cash, gems, monthGoal, monthSavings, goal, jollyGoal, freeGoal, level, nickname, rank, totalSavings, sceneMovement, sceneQueue }) {
    const [index, setIndex] = useState(0)
    const [isShowing, setIsShowing] = useState(false)
    const [frame, setFrame] = useState('a')
    const [shipMissing, setShipMissing] = useState(false)
    const [missingTheme, setMissingTheme] = useState('')
    const [goalOpen, setGoalOpen] = useState(false)

    const hasManualScene = sceneMovement !== null
    const queueLength = sceneQueue.length

    useEffect(() => {
        if (queueLength === 0 || hasManualScene) return

        const delay = isShowing ? SCENE_TIME : SHIP_ONLY_TIME
        const timer = setTimeout(() => {
            if (isShowing) {
                setIsShowing(false)
                setIndex((index + 1) % queueLength)
            } else {
                setIsShowing(true)
            }
        }, delay)

        return () => clearTimeout(timer)
    }, [isShowing, index, queueLength, hasManualScene])

    useEffect(() => {
        if (hasManualScene) setIsShowing(false)
    }, [hasManualScene])

    useEffect(() => {
        const timer = setInterval(() => {
            setFrame((current) => (current === 'a' ? 'b' : 'a'))
        }, 600)
        return () => clearInterval(timer)
    }, [])

    useEffect(() => {
        setShipMissing(false)
    }, [level])

    const shipSrc = `${import.meta.env.BASE_URL}ships/ship-${String(level).padStart(2, '0')}-${frame}.jpeg`

    const autoMovement = isShowing && queueLength > 0 ? sceneQueue[index % queueLength] : null
    const currentMovement = sceneMovement || autoMovement
    const themeId = currentMovement && currentMovement.type !== 'transfer' ? currentMovement.theme : null
    const showTheme = themeId && missingTheme !== themeId

    let goalText
    if (level === 14) {
        if (!freeGoal) {
            goalText = 'Du er en legende! Alle skattene er funnet.'
        } else if (totalSavings >= freeGoal) {
            goalText = 'Ny skattejakt er nådd*'
        } else {
            goalText = `Igjen til ny skattejakt: ${(freeGoal - totalSavings).toFixed(2)}`
        }
    } else if (jollyGoal) {
        goalText = totalSavings >= jollyGoal
            ? 'Jolly Roger-skatten er nådd*'
            : `Igjen til Jolly Roger-skatten: ${(jollyGoal - totalSavings).toFixed(2)}`
    } else {
        goalText = totalSavings >= goal
            ? 'Det store byttet er nådd*'
            : `Igjen til det store byttet: ${(goal - totalSavings).toFixed(2)}`
    }

    const needsConfirm = goalText.endsWith('*')
    const goalTarget = level === 14 ? freeGoal : jollyGoal || goal
    const goalTitle = level === 14 ? 'Ny skattejakt' : jollyGoal ? 'Jolly Roger-skatten' : 'Det store byttet'

    return (
        <section>
            <div className="stall">
                <div className="stall-window">
                    <div className={`ship-frame ${getAuraClass(currentMovement)}`}>
                        {showTheme ? (
                            <img
                                className="ship-image theme-image"
                                key={currentMovement.id}
                                style={{ animationDuration: `${SCENE_TIME}ms` }}
                                src={`${import.meta.env.BASE_URL}themes/${themeId}.jpg`}
                                alt={`Scene: ${themeId}`}
                                onError={() => setMissingTheme(themeId)}
                            />
                        ) : shipMissing ? (
                            <p>Her kommer skipet</p>
                        ) : (
                            <img
                                className="ship-image"
                                src={shipSrc}
                                alt={`Skip, nivå ${level}`}
                                onError={() => setShipMissing(true)}
                            />
                        )}
                        {currentMovement && <p className="scene-text">{getSceneText(currentMovement)}</p>}
                    </div>
                </div>
                <img className="stall-img" src={`${import.meta.env.BASE_URL}ui/center.png`} alt="" />
                <h1 className="stall-title">Velkommen om bord {rank} {nickname}!</h1>

                <div className="stall-front">
                    <div className="balances">
                        <div className="balance">
                            <img src={`${import.meta.env.BASE_URL}ui/icon-card.png`} alt="" />
                            <span className="balance-amount">{card.toFixed(2)}</span>
                            <span className="balance-name">Dobloner</span>
                        </div>
                        <div className="balance">
                            <img src={`${import.meta.env.BASE_URL}ui/icon-cash.png`} alt="" />
                            <span className="balance-amount">{cash.toFixed(2)}</span>
                            <span className="balance-name">Gullbarrer</span>
                        </div>
                        <div className="balance">
                            <img src={`${import.meta.env.BASE_URL}ui/icon-gems.png`} alt="" />
                            <span className="balance-amount">{gems.toFixed(2)}</span>
                            <span className="balance-name">Edelstener</span>
                        </div>
                    </div>

                    {monthGoal !== null && (
                        <div>
                            <p>Månedens mål: {monthSavings.toFixed(2)} / {monthGoal.toFixed(2)}</p>
                            <progress value={Math.max(0, monthSavings)} max={monthGoal} />
                        </div>
                    )}
                </div>
                <button
                    type="button"
                    className={needsConfirm ? 'treasure-button treasure-reached' : 'treasure-button'}
                    data-hint="Sjekk hvor mye som mangler til skatten"
                    onClick={() => setGoalOpen(true)}
                >
                    <img className="chest-closed" src={`${import.meta.env.BASE_URL}ui/chest-closed.png`} alt="Skatten" />
                    <img className="chest-open" src={`${import.meta.env.BASE_URL}ui/chest-open.png`} alt="" />
                </button>
            </div>
            {goalOpen && (
                <Dialog title={goalTitle} onClose={() => setGoalOpen(false)}>
                    <p className="dialog-text">
                        {needsConfirm ? goalText.slice(0, -1) : goalText}
                        {needsConfirm && <span className="asterisk">*</span>}
                    </p>
                    {goalTarget && (
                        <p className="dialog-text">Spart så langt: {totalSavings.toFixed(2)} av {goalTarget.toFixed(2)}</p>
                    )}
                    {needsConfirm && <p className="dialog-note">Bekreftes ved månedens slutt</p>}
                    <div className="dialog-buttons">
                        <button type="button" onClick={() => setGoalOpen(false)}>Lukk</button>
                    </div>
                </Dialog>
            )}
        </section>
    )
}

export default GameScreen