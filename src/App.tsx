import './page.css'
import { useEffect, useReducer, useState } from 'react'
import { Hearts } from './components/Hearts'
import { Logo } from './components/Logo'
import { Room } from './components/Room'
import { levels, type Level } from './data/levels'
import { applyChanges, boxesFor, buildRoom, generateChanges, hitTest } from './game/changes'
import { initialState, reducer } from './game/reducer'

const difficulties: Level['difficulty'][] = ['Easy', 'Medium', 'Hard']

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [selectedDifficulty, setSelectedDifficulty] = useState<Level['difficulty'] | null>(null)
  const { phase, secondsLeft, room, changes, found, lives } = state
  const level = levels[state.level]
  const over = phase === 'won' || phase === 'lost'

  useEffect(() => {
    if (phase !== 'memorize' && phase !== 'curtain') return
    const id = setTimeout(
      () => dispatch({ type: phase === 'memorize' ? 'tick' : 'reveal' }),
      phase === 'memorize' ? 1000 : 1500,
    )
    return () => clearTimeout(id)
  }, [phase, secondsLeft])

  function start(index: number) {
    const next = levels[index]
    const newRoom = buildRoom(next)
    dispatch({ type: 'start', level: index, room: newRoom, changes: generateChanges(newRoom, next.moves), seconds: next.seconds })
  }

  function goMenu() {
    setSelectedDifficulty(null)
    dispatch({ type: 'menu' })
  }

  const topbar = (
    <header className="topbar">
      <Logo onClick={goMenu} />
    </header>
  )

  if (phase === 'menu') {
    const visibleLevels = selectedDifficulty
      ? levels.map((l, i) => ({ level: l, index: i })).filter(({ level: l }) => l.difficulty === selectedDifficulty)
      : []

    return (
      <div className="app">
        {topbar}
        <main className="menu">
          <div className="difficulty-list">
            {difficulties.map((d) => {
              const isOpen = selectedDifficulty === d
              return (
                <button
                  key={d}
                  type="button"
                  aria-expanded={isOpen}
                  className={`difficulty-btn${isOpen ? ' is-open' : ''}`}
                  onClick={() => setSelectedDifficulty(isOpen ? null : d)}
                >
                  <span>{d}</span>
                  <span className="caret" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path
                        d="M 6.5 4 L 12 9 L 6.5 14"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              )
            })}
          </div>

          {visibleLevels.length > 0 && (
            <div className="layout-grid">
              {visibleLevels.map(({ level: l, index }) => (
                <button
                  key={l.name}
                  type="button"
                  className="layout-card"
                  onClick={() => start(index)}
                >
                  <span className="layout-preview">
                    <span className="layout-preview-top" style={{ background: l.back }}>
                      {l.high.split(' ').slice(0, 2).join(' ')}
                    </span>
                    <span className="layout-preview-bottom" style={{ background: l.floor }}>
                      {l.ground.split(' ').slice(0, 3).join(' ')}
                    </span>
                  </span>
                  <span className="layout-name">{l.name}</span>
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    )
  }

  const marks = changes.flatMap((c) => {
    const isFound = found.includes(c.itemId)
    if (!isFound && phase !== 'lost') return []
    const item = room.items.find((i) => i.id === c.itemId)!
    const fromAnchor = room.anchors.find((a) => a.id === item.anchorId)!
    const [from, to] = boxesFor(room, c)
    return [{ item, from, to, fromAnchor, color: isFound ? 'green' : 'red' }]
  })

  return (
    <div className="app">
      {topbar}
      <main className="game">
        <h1>{level.name}</h1>
        {(phase === 'guess' || over) && <Hearts lives={lives} />}
        {phase === 'memorize' && <p>Memorise the scene: {secondsLeft}</p>}
        {phase === 'curtain' && <p>No peeking…</p>}
        {phase === 'guess' && <p>What moved? Found {found.length}/{changes.length}</p>}
        {phase === 'won' && <p>You found them all!</p>}
        {phase === 'lost' && <p>Out of lives. The missed ones are in red.</p>}
        {phase !== 'curtain' && (
          <Room
            room={room}
            scene={level}
            items={phase === 'memorize' ? room.items : applyChanges(room, changes)}
            marks={marks}
            onPick={(x, y) => dispatch({ type: 'guess', itemId: hitTest(room, changes, x, y) })}
          />
        )}
        <p>
          <button onClick={goMenu}>All levels</button>{' '}
          {over && <button onClick={() => start(state.level)}>Play again</button>}{' '}
          {phase === 'won' && state.level < levels.length - 1 && (
            <button onClick={() => start(state.level + 1)}>Next level</button>
          )}
        </p>
      </main>
    </div>
  )
}
