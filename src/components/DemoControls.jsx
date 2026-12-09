function DemoControls({ today, onAdvanceDay, onReset }) {
    return (
        <footer>
            <small>Demo: {today}</small>
            <button type="button" onClick={onAdvanceDay}>+1 dag</button>
            <button type="button" onClick={onReset}>Nullstill</button>
        </footer>
    )
}

export default DemoControls