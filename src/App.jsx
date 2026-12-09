import Header from './components/Header'
import GameScreen from './components/GameScreen'
import MovementsPanel from './components/MovementsPanel'
import PathMap from './components/PathMap'
import Logbook from './components/Logbook'

function App() {
  return (
    <div>
      <Header />
      <MovementsPanel />
      <GameScreen />
      <PathMap />
      <Logbook />
    </div>
  )
}

export default App