import { getResultMessage } from '../utils/resultText'

function MonthResult({ info, onContinue }) {
    const message = getResultMessage(info)

    return (
        <div className="screen">
            <h2>Månedens resultat</h2>
            <h3>{message.title}</h3>
            {message.lines.map((line) => (
                <p key={line}>{line}</p>
            ))}
            <button onClick={onContinue}>Fortsett</button>
        </div>
    )
}

export default MonthResult