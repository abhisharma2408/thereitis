export type Phase = 'ready' | 'memorize' | 'curtain' | 'guess'

export interface State {
  phase: Phase
  secondsLeft: number
}

export type Action = { type: 'start' } | { type: 'tick' } | { type: 'reveal' }

export const initialState: State = { phase: 'ready', secondsLeft: 10 }

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      return { phase: 'memorize', secondsLeft: 10 }
    case 'tick':
      return state.secondsLeft > 1
        ? { ...state, secondsLeft: state.secondsLeft - 1 }
        : { phase: 'curtain', secondsLeft: 0 }
    case 'reveal':
      return { ...state, phase: 'guess' }
  }
}
