import { useEffect, useReducer } from 'react'
import { Room } from './components/Room'
import { room1 } from './data/room1'
import { initialState, reducer } from './game/reducer'

export default function App() {
  const [{ phase, secondsLeft }, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (phase !== 'memorize' && phase !== 'curtain') return
    const id = setTimeout(
      () => dispatch({ type: phase === 'memorize' ? 'tick' : 'reveal' }),
      phase === 'memorize' ? 1000 : 1500,
    )
    return () => clearTimeout(id)
  }, [phase, secondsLeft])

  return (
    <main style={{ textAlign: 'center', padding: 16 }}>
      <h1>There It Is</h1>
      {phase === 'ready' && <button onClick={() => dispatch({ type: 'start' })}>Start</button>}
      {phase === 'memorize' && <p>Memorise the room: {secondsLeft}</p>}
      {phase === 'curtain' && <p>No peeking…</p>}
      {phase === 'guess' && <p>What changed?</p>}
      {(phase === 'memorize' || phase === 'guess') && <Room room={room1} />}
    </main>
  )
}
