function Intro({ onStart, onDemo, canContinue, onContinue }) {
    return (
        <div className="intro">
            <img className="intro-img" src={`${import.meta.env.BASE_URL}ui/intro.png`} alt="" />
            <img className="intro-logo" src={`${import.meta.env.BASE_URL}ui/logo.png`} alt="Piratskattejakt" />
            <div className="intro-content">
                <h2>Fyll skattekisten. Bli en legende på de sju hav.</h2>

                <p>Sett seil på eventyret, øk skatten din og nå målene dine.</p>
                <p>Hold oversikt over skattekisten din: dobloner (hovedkontoen din, for eksempel penger i banken), gullbarrer (kontanter eller andre kontoer) og edelstener (nødfond eller andre kontoer).</p>
                <p>Sett målet for hver måned, og det store byttet du drømmer om å nå over flere måneder.</p>
                <p>Før inn inntekter og utgifter, stig i grad og se skipet og berømmelsen din vokse.</p>
                <p>Hver måned gjør du opp status og justerer kursen.</p>
                <p>Alt blir skrevet ned i loggboken din.</p>
                <p>Velg mellom flere temaer for en enda mer levende opplevelse.</p>
                <p>Start reisen og bli en legendarisk pirat!</p>

                <button onClick={canContinue ? onContinue : onStart}>
                    {canContinue ? 'Fortsett reisen' : 'Start reisen'}
                </button>
                <button className="demo-button" onClick={onDemo}>Last inn demo</button>
                <p>Prøv en ferdig reise med eksempeldata.</p>
                <p className="intro-info">Dataene dine lagres kun i nettleseren din. Ingen konto trengs.</p>
            </div>
        </div>
    )
}

export default Intro