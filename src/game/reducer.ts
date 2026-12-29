import type { Change } from './changes'
import type { Room } from './types'

export interface State {
  phase: 'menu' | 'memorize' | 'curtain' | 'guess' | 'won' | 'lost'
  level: number
  room: Room
  changes: Change[]
  found: string[]
  lives: number
  secondsLeft: number
}

export type Action =
  | { type: 'start'; level: number; room: Room; changes: Change[]; seconds: number }
  | { type: 'menu' | 'tick' | 'reveal' }
  | { type: 'guess'; itemId: string | null }

export const initialState: State = {
  phase: 'menu', level: 0, room: { anchors: [], items: [] }, changes: [], found: [], lives: 3, secondsLeft: 0,
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'memorize', level: action.level, room: action.room, changes: action.changes, secondsLeft: action.seconds }
    case 'menu':
      return initialState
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
