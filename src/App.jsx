import { useState } from 'react'
import Header from './components/Header'
import GameScreen from './components/GameScreen'
import MovementsPanel from './components/MovementsPanel'
import PathMap from './components/PathMap'
import Logbook from './components/Logbook'
import Onboarding from './components/OnBoarding'

function App() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('pirat-okonomi-profile')
    return saved ? JSON.parse(saved) : null
  })
  const [movements, setMovements] = useState(() => {
    const saved = localStorage.getItem('pirat-okonomi-movements')
    return saved ? JSON.parse(saved) : []
  })

  function handleAddMovement(movement) {
    const newMovements = [...movements, movement]
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(newMovements))
    setMovements(newMovements)
  }


  function handleOnboardingDone(data) {
    localStorage.setItem('pirat-okonomi-profile', JSON.stringify(data))
    setProfile(data)
  }

  if (!profile) {
    return <Onboarding onDone={handleOnboardingDone} />
  }

  return (
    <div className="app">
      <div className="area-header">
        <Header nickname={profile.nickname} />
      </div>
      <div className="area-movements">
        <MovementsPanel movements={movements} onAdd={handleAddMovement} />
      </div>
      <div className="area-game">
        <GameScreen card={profile.startCard} cash={profile.startCash} />
      </div>
      <div className="area-map">
        <PathMap />
      </div>
      <div className="area-logbook">
        <Logbook />
      </div>
    </div>
  )
}

export default App