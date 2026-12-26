import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Bubbles from './components/Bubbles'
import { ConfirmProvider } from './components/ConfirmProvider'
import HintLayer from './components/HintLayer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfirmProvider>
      <App />
      <HintLayer />
    </ConfirmProvider>
    <Bubbles />
  </StrictMode>,
)
