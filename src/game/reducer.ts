import type { Change } from './changes'

export type Phase = 'ready' | 'memorize' | 'curtain' | 'guess' | 'won' | 'lost'

export interface State {
  phase: Phase
  secondsLeft: number
  changes: Change[]
  found: string[]
  lives: number
}

export type Action =
  | { type: 'start'; changes: Change[] }
  | { type: 'tick' }
  | { type: 'reveal' }
  | { type: 'guess'; itemId: string | null }

export const initialState: State = { phase: 'ready', secondsLeft: 10, changes: [], found: [], lives: 3 }

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'memorize', changes: action.changes }
    case 'tick':
      return state.secondsLeft > 1
        ? { ...state, secondsLeft: state.secondsLeft - 1 }
        : { ...state, phase: 'curtain', secondsLeft: 0 }
    case 'reveal':
      return { ...state, phase: 'guess' }
    case 'guess': {
      if (state.phase !== 'guess') return state
      if (action.itemId === null) {
        const lives = state.lives - 1
        return { ...state, lives, phase: lives === 0 ? 'lost' : 'guess' }
      }
      if (state.found.includes(action.itemId)) return state
      const found = [...state.found, action.itemId]
      return { ...state, found, phase: found.length === state.changes.length ? 'won' : 'guess' }
    }
  }
}
