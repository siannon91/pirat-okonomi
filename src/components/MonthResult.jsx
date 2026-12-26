import { getResultMessage } from '../utils/resultText'

function MonthResult({ info, onContinue }) {
    const message = getResultMessage(info)

    return (
        <div className="scroll-screen">
            <img className="scroll-img" src={`${import.meta.env.BASE_URL}ui/scroll.png`} alt="" />
            <div className="scroll-content">
                <h2>Månedens resultat</h2>
                <h3>{message.title}</h3>
                {message.lines.map((line) => (
                    <p key={line}>{line}</p>
                ))}
            </div>
                <button onClick={onContinue}>Fortsett</button>
        </div>
    )
}

export default MonthResult