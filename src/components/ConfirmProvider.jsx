import { createContext, useContext, useState } from 'react'
import Dialog from './Dialog'

const ConfirmContext = createContext(null)

export function ConfirmProvider({ children }) {
    const [request, setRequest] = useState(null)

    function confirm(message) {
        return new Promise((resolve) => {
            setRequest({ message: message, resolve: resolve })
        })
    }

    function answer(value) {
        request.resolve(value)
        setRequest(null)
    }

    return (
        <ConfirmContext.Provider value={confirm}>
            {children}
            {request && (
                <Dialog title="Bekreft" onClose={() => answer(false)}>
                    <p className="dialog-message">{request.message}</p>
                    <div className="dialog-buttons">
                        <button type="button" onClick={() => answer(true)}>Ja</button>
                        <button type="button" onClick={() => answer(false)}>Nei</button>
                    </div>
                </Dialog>
            )}
        </ConfirmContext.Provider>
    )
}

export function useConfirm() {
    return useContext(ConfirmContext)
}