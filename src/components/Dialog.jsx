function Dialog({ title, children, onClose }) {
    return (
        <div className="dialog-backdrop" onClick={onClose}>
            <div className="dialog" onClick={(e) => e.stopPropagation()}>
                <h2>{title}</h2>
                {children}
            </div>
        </div>
    )
}

export default Dialog