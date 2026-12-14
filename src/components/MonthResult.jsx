function MonthResult({ reached, rankName, addition, onContinue }) {
    return (
        <div>
            <h2>Månedens resultat</h2>
            {reached ? (
                <>
                    <h3>Målet er nådd!</h3>
                    <p>Skipet kom trygt i havn, og skattekisten er full. Mannskapet jubler for deg!</p>
                    <p>Du er forfremmet til {rankName}!</p>
                    <p>Skipet har fått en ny del: {addition}.</p>
                </>
            ) : (
                <>
                    <h3>Stormen var for hard denne gangen</h3>
                    <p>Skattekisten ble ikke helt full, men en god pirat gir aldri opp. Sett kursen på nytt og prøv igjen neste måned.</p>
                    <p>Du beholder graden din: {rankName}.</p>
                </>
            )}
            <button onClick={onContinue}>Fortsett</button>
        </div>
    )
}

export default MonthResult