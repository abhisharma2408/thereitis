import './page.css'
import { useEffect, useReducer } from 'react'
import { Room } from './components/Room'
import { Hearts } from './components/Hearts'
import { room1 } from './data/room1'
import { applyChanges, boxesFor, generateChanges, hitTest } from './game/changes'
import { initialState, reducer } from './game/reducer'

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { phase, secondsLeft, changes, found, lives } = state
  const over = phase === 'won' || phase === 'lost'

  useEffect(() => {
    if (phase !== 'memorize' && phase !== 'curtain') return
    const id = setTimeout(
      () => dispatch({ type: phase === 'memorize' ? 'tick' : 'reveal' }),
      phase === 'memorize' ? 1000 : 1500,
    )
    return () => clearTimeout(id)
  }, [phase, secondsLeft])

  const marks = changes.flatMap((c) => {
    const isFound = found.includes(c.itemId)
    if (!isFound && phase !== 'lost') return []
    return boxesFor(room1, c).map((b) => ({ ...b, color: isFound ? 'green' : 'red' }))
  })

  return (
    <main style={{ textAlign: 'center', padding: 16 }}>
      <h1>There It Is</h1>
      {(phase === 'guess' || over) && <Hearts lives={lives} />}
      {(phase === 'ready' || over) && (
        <button onClick={() => dispatch({ type: 'start', changes: generateChanges(room1) })}>
          {over ? 'Play again' : 'Start'}
        </button>
      )}
      {phase === 'memorize' && <p>Memorise the room: {secondsLeft}</p>}
      {phase === 'curtain' && <p>No peeking…</p>}
      {phase === 'guess' && <p>What changed? Found {found.length}/{changes.length}</p>}
      {phase === 'won' && <p>You found them all!</p>}
      {phase === 'lost' && <p>Out of lives. The missed changes are in red.</p>}
      {(phase === 'memorize' || phase === 'guess' || over) && (
        <Room
          room={room1}
          items={phase === 'memorize' ? room1.items : applyChanges(room1, changes)}
          marks={marks}
          onPick={(x, y) => dispatch({ type: 'guess', itemId: hitTest(room1, changes, x, y) })}
        />
      )}
    </main>
  )
}
