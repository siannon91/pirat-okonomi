import Header from './components/Header'
import GameScreen from './components/GameScreen'
import MovementsPanel from './components/MovementsPanel'
import PathMap from './components/PathMap'
import Logbook from './components/Logbook'
import Onboarding from './components/OnBoarding'

function App() {
  const hasProfile = false

  if (!hasProfile) {
    return <Onboarding />
  }

  return (
    <div className="app">
      <div className="area-header">
        <Header />
      </div>
      <div className="area-movements">
        <MovementsPanel />
      </div>
      <div className="area-game">
        <GameScreen />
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