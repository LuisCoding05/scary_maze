import { useMemo, useState } from 'react'
import GameScreen from './screens/GameScreen.jsx'
import IntroScreen from './screens/IntroScreen.jsx'
import LevelSelectScreen from './screens/LevelSelectScreen.jsx'
import WinScreen from './screens/WinScreen.jsx'
import levels from './data/levels.js'
import './App.css'

const STORAGE_UNLOCKS = 'scary-maze-unlocks'
const STORAGE_RANKING = 'scary-maze-ranking'

function loadUnlocked() {
  if (globalThis.window === undefined || globalThis.localStorage === undefined) return [1]
  try {
    const stored = JSON.parse(globalThis.localStorage.getItem(STORAGE_UNLOCKS))
    return Array.isArray(stored) && stored.length ? stored : [1]
  } catch {
    return [1]
  }
}

function saveUnlocked(unlocked) {
  globalThis.localStorage.setItem(STORAGE_UNLOCKS, JSON.stringify(unlocked))
}

function loadRanking() {
  if (globalThis.window === undefined || globalThis.localStorage === undefined) return []
  try {
    const stored = JSON.parse(globalThis.localStorage.getItem(STORAGE_RANKING))
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

function saveRanking(totalFails) {
  const current = loadRanking()
  const next = [...current, { score: totalFails, date: new Date().toISOString() }]
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
  globalThis.localStorage.setItem(STORAGE_RANKING, JSON.stringify(next))
  return next
}

function App() {
  const [screen, setScreen] = useState('intro')
  const [activeLevelId, setActiveLevelId] = useState(1)
  const [unlockedLevels, setUnlockedLevels] = useState(() => loadUnlocked())
  const [sessionFails, setSessionFails] = useState(0)
  const [rankings, setRankings] = useState(() => loadRanking())
  const [lastWinData, setLastWinData] = useState(null)

  const activeLevel = useMemo(
    () => levels.find((level) => level.id === activeLevelId) ?? levels[0],
    [activeLevelId],
  )

  const handleStart = (levelId) => {
    setActiveLevelId(levelId)
    setScreen('game')
  }

  const handleLevelComplete = (levelId, levelFails) => {
    const nextLevel = levels.find((level) => level.id === levelId + 1)
    const unlocked = new Set(unlockedLevels)
    if (nextLevel) unlocked.add(nextLevel.id)
    unlocked.add(1)
    const unlockedArray = Array.from(unlocked).sort((a, b) => a - b)
    setUnlockedLevels(unlockedArray)
    saveUnlocked(unlockedArray)

    const totalFails = sessionFails + levelFails
    setSessionFails(totalFails)

    const currentRankings = nextLevel ? rankings : saveRanking(totalFails)
    if (!nextLevel) setRankings(currentRankings)

    setLastWinData({
      levelId,
      levelName: levels.find((item) => item.id === levelId)?.name || '',
      totalFails,
      nextLevelId: nextLevel?.id ?? null,
    })
    setScreen('win')
  }

  const handleNextLevel = (nextLevelId) => {
    setActiveLevelId(nextLevelId)
    setScreen('game')
  }

  const handleMenu = () => {
    setScreen('levelSelect')
  }

  return (
    <div className="app-shell">
      {screen === 'intro' && <IntroScreen onPlay={() => setScreen('levelSelect')} />}
      {screen === 'levelSelect' && (
        <LevelSelectScreen
          levels={levels}
          unlockedLevels={unlockedLevels}
          onSelect={handleStart}
          onBack={() => setScreen('intro')}
        />
      )}
      {screen === 'game' && (
        <GameScreen
          key={activeLevel.id}
          level={activeLevel}
          onMenu={handleMenu}
          onComplete={handleLevelComplete}
        />
      )}
      {screen === 'win' && lastWinData && (
        <WinScreen
          data={lastWinData}
          rankings={rankings}
          onNextLevel={handleNextLevel}
          onMenu={handleMenu}
        />
      )}
    </div>
  )
}

export default App
