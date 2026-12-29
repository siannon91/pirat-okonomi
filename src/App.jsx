import { useState, useEffect } from 'react'
import Header from './components/Header'
import GameScreen from './components/GameScreen'
import MovementsPanel from './components/MovementsPanel'
import PathMap from './components/PathMap'
import Logbook from './components/Logbook'
import Onboarding from './components/OnBoarding'
import { getToday, addDays, getFirstDayOfNextMonth, getDaysInMonth } from './utils/dates'
import { calculateBalance } from './utils/balances'
import DemoControls from './components/DemoControls'
import { calculateMonthSavings, calculateTotalSavings } from './utils/savings'
import { SCENE_TIME } from './utils/scene'
import PortPreparation from './components/PortPreparation'
import MonthClosing from './components/MonthClosing'
import { getLevel, getRank } from './utils/rank'
import MonthResult from './components/MonthResult'
import { getRecurringItems } from './utils/recurring'
import { saveDemoData, clearAllData, hasBackup, restoreBackup } from './utils/demo'
import Intro from './components/Intro'
import FinalScreen from './components/FinalScreen'
import { useConfirm } from './components/ConfirmProvider'

function App() {
  const [started, setStarted] = useState(false)
  const [draft, setDraft] = useState(null)
  const [paused, setPaused] = useState(false)
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('pirat-okonomi-profile')
    return saved ? JSON.parse(saved) : null
  })
  const [movements, setMovements] = useState(() => {
    const saved = localStorage.getItem('pirat-okonomi-movements')
    return saved ? JSON.parse(saved) : []
  })
  const [simulatedDate, setSimulatedDate] = useState(() => {
    return localStorage.getItem('pirat-okonomi-sim-date')
  })
  const [months, setMonths] = useState(() => {
    const saved = localStorage.getItem('pirat-okonomi-months')
    return saved ? JSON.parse(saved) : []
  })
  const [selectedDate, setSelectedDate] = useState(null)
  const [scene, setScene] = useState(null)
  const confirm = useConfirm()

  useEffect(() => {
    if (!scene) return
    const timer = setTimeout(() => setScene(null), SCENE_TIME)
    return () => clearTimeout(timer)
  }, [scene])

  function handleAddMovement(movement) {
    const newMovements = [...movements, movement]
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(newMovements))
    setMovements(newMovements)
    if (movement.date === (simulatedDate || getToday())) {
      setScene({ id: movement.id })
    }
  }

  function handleDeleteMovement(id) {
    const newMovements = movements.filter((movement) =>
      movement.id !== id)
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(newMovements))
    setMovements(newMovements)
  }

  function handleEditMovement(updated) {
    const newMovements = movements.map((movement) =>
      movement.id === updated.id ? updated : movement
    )
    localStorage.setItem('pirat-okonomi-movements',
      JSON.stringify(newMovements))
    setMovements(newMovements)
  }

  function handleOnboardingDone(data) {
    const newProfile = {
      nickname: data.nickname,
      goal: 0,
      startCard: data.startCard,
      startCash: data.startCash,
      startGems: data.startGems,
      gender: data.gender,
    }
    localStorage.setItem('pirat-okonomi-profile', JSON.stringify(newProfile))
    setProfile(newProfile)
  }

  function handleBackToOnboarding() {
    setDraft(profile)
    localStorage.removeItem('pirat-okonomi-profile')
    setStarted(true)
    setProfile(null)
  }

  function handleBackToIntro() {
    setStarted(false)
    setProfile(null)
    setPaused(true)
  }

  function handleContinue() {
    if (hasBackup()) {
      restoreBackup()
      return
    }
    setProfile(JSON.parse(localStorage.getItem('pirat-okonomi-profile')))
    setPaused(false)
  }

  if (!profile) {
    if (!started) {
      return <Intro onStart={() => setStarted(true)} onDemo={handleLoadDemo} canContinue={paused} onContinue={handleContinue} />
    }
    return (
      <Onboarding
        onDone={handleOnboardingDone}
        onBack={() => setStarted(false)}
        initial={draft}
      />
    )
  }

  const today = simulatedDate || getToday()
  const monthEntries = movements
    .filter((movement) => movement.date.slice(0, 7) === today.slice(0, 7))
    .filter((movement) => movement.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date))
  const logbookEntries = selectedDate
    ? movements.filter((movement) => movement.date === selectedDate)
    : monthEntries
  const sceneMovement = scene
    ? movements.find((movement) => movement.id === scene.id) || null
    : null
  const sceneQueue = movements.filter((movement) => movement.date === (selectedDate || today))
  const card = calculateBalance(profile.startCard, movements, 'card', today)
  const cash = calculateBalance(profile.startCash, movements, 'cash', today)
  const gems = calculateBalance(profile.startGems || 0, movements, 'gems', today)
  const startBalances = {
    card: profile.startCard,
    cash: profile.startCash,
    gems: profile.startGems || 0,
  }

  const currentMonth = months.find((month) => month.id === today.slice(0, 7))
  const todayMonthId = today.slice(0, 7)
  const monthToClose = months.find(
    (month) => month.status === 'open' && month.id < todayMonthId
  )
  const monthToShow = months.find((month) => month.resultSeen === false)
  const lastMonth = months[months.length - 1]
  const recurringItems = lastMonth ? getRecurringItems(movements, lastMonth.id) : []
  const closingMovements = monthToClose
    ? movements
      .filter((movement) => movement.date.slice(0, 7) === monthToClose.id)
      .sort((a, b) => a.date.localeCompare(b.date))
    : []
  const monthSavings = currentMonth
    ? calculateMonthSavings(movements, currentMonth.id, today)
    : 0
  const campaignStart = months.length > 0 ? months[0].id : today.slice(0, 7)
  const totalSavings = calculateTotalSavings(movements, campaignStart, today)
  const level = getLevel(months, profile.goal, profile.jollyGoal)
  const rank = getRank(level, profile.gender)
  const previousMonths = monthToShow ? months.filter((month) => month.id !== monthToShow.id) : []
  const levelBefore = getLevel(previousMonths, profile.goal, profile.jollyGoal)
  const totalAtResult = monthToShow ? (monthToShow.totalSavings || 0) : 0
  const totalBefore = previousMonths.length > 0 ? (previousMonths[previousMonths.length - 1].totalSavings || 0) : 0
  const resultInfo = {
    reached: monthToShow ? monthToShow.reached : false,
    promoted: level > levelBefore,
    level: level,
    rankName: rank.name,
    addition: rank.addition,
    bottinoRemaining: Math.max(profile.goal - totalAtResult, 0),
    jollyGoal: profile.jollyGoal,
    jollyRemaining: profile.jollyGoal ? Math.max(profile.jollyGoal - totalAtResult, 0) : 0,
    freeReached: Boolean(profile.freeGoal) && totalAtResult >= profile.freeGoal && totalBefore < profile.freeGoal,
  }
  const savedSoFar = lastMonth ? (lastMonth.totalSavings || 0) : 0
  const canSetJolly = profile.goal > 0 && savedSoFar >= profile.goal && !profile.jollyGoal
  const canEditGoal = !profile.goal || savedSoFar < profile.goal
  const canSetFree = level === 14 && (!profile.freeGoal || savedSoFar >= profile.freeGoal)
  const isDemo = localStorage.getItem('pirat-okonomi-demo') === 'true'

  function handleAdvanceDay() {
    const newDate = addDays(today, 1)
    localStorage.setItem('pirat-okonomi-sim-date', newDate)
    setSimulatedDate(newDate)
    setSelectedDate(null)
  }

  function handleNextMonth() {
    const newDate = getFirstDayOfNextMonth(today)
    localStorage.setItem('pirat-okonomi-sim-date', newDate)
    setSimulatedDate(newDate)
    setSelectedDate(null)
  }

  function handleSelectDay(dateString) {
    setSelectedDate(dateString === selectedDate ? null : dateString)
  }

  function handleSelectEntry(id) {
    setScene({ id: id })
  }

  function handleStartMonth(goal, items, jollyGoal, newGoal, freeGoal) {
    const monthId = today.slice(0, 7)
    const newMonth = { id: monthId, goal: goal, status: 'open' }
    const newMonths = [...months, newMonth]
    const lastDayNumber = getDaysInMonth(monthId)
    const newItems = items
      .filter((item) => Number(item.amount) > 0)
      .map((item, index) => {
        const day = Math.min(Math.max(Number(item.day) || 1, 1), lastDayNumber)
        return {
          ...item,
          id: Date.now() + index,
          date: `${monthId}-${String(day).padStart(2, '0')}`,
          amount: Number(item.amount),
        }
      })
    const newMovements = [...movements, ...newItems]

    if (jollyGoal) {
      const newProfile = { ...profile, jollyGoal: jollyGoal }
      setProfile(newProfile)
      localStorage.setItem('pirat-okonomi-profile', JSON.stringify(newProfile))
    }

    if (newGoal && newGoal !== profile.goal) {
      const newProfile = { ...profile, goal: newGoal }
      setProfile(newProfile)
      localStorage.setItem('pirat-okonomi-profile', JSON.stringify(newProfile))
    }

    if (freeGoal) {
      const newProfile = { ...profile, freeGoal: freeGoal }
      setProfile(newProfile)
      localStorage.setItem('pirat-okonomi-profile', JSON.stringify(newProfile))
    }

    localStorage.setItem('pirat-okonomi-months', JSON.stringify(newMonths))
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(newMovements))
    setMonths(newMonths)
    setMovements(newMovements)
  }

  function handleCloseMonth(real) {
    const lastDay = `${monthToClose.id}-${String(getDaysInMonth(monthToClose.id)).padStart(2, '0')}`
    const expectedBalances = { card: card, cash: cash, gems: gems }

    const adjustments = []
    for (const account of ['card', 'cash', 'gems']) {
      const difference = Math.round((real[account] - expectedBalances[account]) * 100) / 100
      if (difference === 0) continue
      adjustments.push({
        id: Date.now() + adjustments.length,
        type: difference > 0 ? 'income' : 'expense',
        account: account,
        toAccount: null,
        theme: '',
        recurring: false,
        adjustment: true,
        date: lastDay,
        amount: Math.abs(difference),
        description: 'Kursjustering',
      })
    }
    const newMovements = [...movements, ...adjustments]
    const savings = Math.round(calculateMonthSavings(newMovements, monthToClose.id, today) * 100) / 100
    const reached = savings >= monthToClose.goal
    const totalAtClose = Math.round(calculateTotalSavings(newMovements, campaignStart, lastDay) * 100) / 100
    const newMonths = months.map((month) =>
      month.id === monthToClose.id ? { ...month, status: 'closed', savings: savings, reached: reached, totalSavings: totalAtClose, resultSeen: false } : month
    )
    localStorage.setItem('pirat-okonomi-movements', JSON.stringify(newMovements))
    localStorage.setItem('pirat-okonomi-months', JSON.stringify(newMonths))
    setMovements(newMovements)
    setMonths(newMonths)
  }

  function handleResultSeen() {
    const newMonths = months.map((month) =>
      month.id === monthToShow.id ? { ...month, resultSeen: true } : month
    )
    localStorage.setItem('pirat-okonomi-months', JSON.stringify(newMonths))
    setMonths(newMonths)
  }

  function handleLoadDemo() {
    saveDemoData()
  }

  function handleFinalContinue() {
    const newProfile = { ...profile, finalSeen: true }
    setProfile(newProfile)
    localStorage.setItem('pirat-okonomi-profile', JSON.stringify(newProfile))
  }

  async function handleClearAll() {
    if (isDemo) {
      if (hasBackup()) {
        setStarted(false)
        setProfile(null)
        setPaused(true)
      } else {
        clearAllData()
      }
      return
    }
    if (await confirm('Er du sikker på at du vil slette alt? Dette kan ikke angres.')) {
      clearAllData()
    }
  }

  if (monthToClose) {
    return (
      <>
        <MonthClosing
          monthId={monthToClose.id}
          expected={{ card: card, cash: cash, gems: gems }}
          onConfirm={handleCloseMonth}
          monthMovements={closingMovements}
        />
        <DemoControls
          today={today}
          onAdvanceDay={handleAdvanceDay}
          onNextMonth={handleNextMonth}
          onReset={handleLoadDemo}
          onClearAll={handleClearAll}
          onBackToIntro={handleBackToIntro}
          isDemo={isDemo}
        />
      </>
    )
  }

  if (monthToShow) {
    return (
      <MonthResult
        info={resultInfo}
        onContinue={handleResultSeen}
      />
    )
  }

  if (level === 14 && !profile.finalSeen) {
    return <FinalScreen onContinue={handleFinalContinue} onRestart={handleClearAll} />
  }

  if (!currentMonth) {
    return (
      <>
        {months.length === 0 && (
          <button
            type="button"
            className="back-arrow"
            data-hint="Tilbake"
            aria-label="Tilbake"
            onClick={handleBackToOnboarding}
          >
            ←
          </button>
        )}
        <PortPreparation
          monthId={today.slice(0, 7)}
          recurringItems={recurringItems}
          onConfirm={handleStartMonth}
          canSetJolly={canSetJolly}
          canSetFree={canSetFree}
          savedSoFar={savedSoFar}
          canEditGoal={canEditGoal}
          bigGoal={profile.goal}
        />
        <DemoControls
          today={today}
          onAdvanceDay={handleAdvanceDay}
          onNextMonth={handleNextMonth}
          onReset={handleLoadDemo}
          onClearAll={handleClearAll}
          onBackToIntro={handleBackToIntro}
          isDemo={isDemo}
        />
      </>
    )
  }

  return (
    <div className="app">

      <div className="area-movements">
        <MovementsPanel
          movements={movements}
          onAdd={handleAddMovement}
          onEdit={handleEditMovement}
          onDelete={handleDeleteMovement}
          today={today}
          startBalances={startBalances}
          months={months}
        />
      </div>
      <div className="area-game">
        <GameScreen
          card={card}
          cash={cash}
          gems={gems}
          monthGoal={currentMonth ? currentMonth.goal : null}
          monthSavings={monthSavings}
          goal={profile.goal}
          totalSavings={totalSavings}
          sceneMovement={sceneMovement}
          sceneQueue={sceneQueue}
          jollyGoal={profile.jollyGoal}
          freeGoal={profile.freeGoal}
          level={level}
          nickname={profile.nickname}
          rank={rank.name}
        />
      </div>

      <div className="area-map">
        <div className={level === 14 ? 'avatar-frame avatar-legend' : 'avatar-frame'}>
          <img
            className="avatar-photo"
            src={`${import.meta.env.BASE_URL}avatars/${profile.gender || 'male'}/avatar-${String(level).padStart(2, '0')}.png`}
            alt={`Avatar, nivå ${level}`}
          />
          {level !== 14 && <img className="avatar-rope" src={`${import.meta.env.BASE_URL}ui/rope-frame.png`} alt="" />}
        </div>
        <div className="map-frame">
          <img className="map-img" src={`${import.meta.env.BASE_URL}ui/map.png`} alt="" />
          <div className="map-content">
            <PathMap
              monthId={today.slice(0, 7)}
              today={today}
              selectedDate={selectedDate}
              onSelectDay={handleSelectDay}
            />
          </div>
        </div>
      </div>

      <div className="area-logbook">
        <div className="log-frame">
          <img className="log-img" src={`${import.meta.env.BASE_URL}ui/log.png`} alt="" />
          <img className="wheel" src={`${import.meta.env.BASE_URL}ui/ruder.png`} alt="" />
          <div className="log-content">
            <Logbook
              entries={logbookEntries}
              selectedDate={selectedDate}
              onSelectEntry={handleSelectEntry}
            />
          </div>
        </div>
      </div>

      <DemoControls
        today={today}
        onAdvanceDay={handleAdvanceDay}
        onNextMonth={handleNextMonth}
        onReset={handleLoadDemo}
        onClearAll={handleClearAll}
        onBackToIntro={handleBackToIntro}
        isDemo={isDemo}
      />
    </div>
  )
}

export default App