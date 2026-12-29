function DemoControls({ today, onAdvanceDay, onNextMonth, onReset, onClearAll, onBackToIntro, isDemo }) {

    if (!isDemo) {
        return (
            <>
                <button type="button" className="clear-button intro-button" onClick={onBackToIntro}>Tilbake til intro</button>
                <button type="button" className="clear-button" onClick={onClearAll}>Slett alt</button>
            </>
        )
    }

    return (
        <footer className="demo-bar">
            <small>Demo: {today}</small>

            {isDemo && (
                <>
                    <button type="button" onClick={onAdvanceDay}>+1 dag</button>
                    <button type="button" onClick={onNextMonth}>Neste måned</button>
                    <button type="button" onClick={onReset}>Nullstill</button>
                </>
            )}
            <button type="button" onClick={onClearAll}>{isDemo ? 'Tilbake til intro' : 'Slett alt'}</button>
        </footer>
    )
}

export default DemoControls