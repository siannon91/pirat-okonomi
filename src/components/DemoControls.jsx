function DemoControls({ today, onAdvanceDay, onNextMonth, onReset, onLoadDemo, onClearAll }) {
    return (
        <footer>
            <small>Demo: {today}</small>
            <button type="button" onClick={onAdvanceDay}>+1 dag</button>
            <button type="button" onClick={onNextMonth}>Neste måned</button>
            <button type="button" onClick={onReset}>Nullstill</button>
            <button type="button" onClick={onLoadDemo}>Last inn demo</button>
            <button type="button" onClick={onClearAll}>Slett alt</button>
        </footer>
    )
}

export default DemoControls