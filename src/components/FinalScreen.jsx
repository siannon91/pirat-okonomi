function FinalScreen({ onContinue, onRestart }) {
    return (
        <div className="dialog dialog-final">
            <h1>Du er blitt en legendarisk pirat!</h1>
            <p>Du har erobret den største av alle skatter, og berømmelsen din er kjent over alle de sju hav.</p>
            <p>Vil du fortsette å seile fritt med tittelen du har vunnet, eller begynne reisen på nytt fra begynnelsen?</p>

            <div className="dialog-buttons">
                <button onClick={onContinue}>Fortsett å seile</button>
                <button onClick={onRestart}>Begynn på nytt</button>
            </div>
        </div>
    )
}

export default FinalScreen