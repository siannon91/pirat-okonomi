import Header from './components/Header'
import GameScreen from './components/GameScreen'
import MovementsPanel from './components/MovementsPanel'
import PathMap from './components/PathMap'

function App() {
  return (
    <div>
      <Header />
      <MovementsPanel />
      <GameScreen />
      <PathMap />
    </div>
  )
}

export default App