function DemoControls({ today, onAdvanceDay, onNextMonth, onReset, onClearAll, isDemo }) {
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