import type { Progress } from './types';

export type Screen = 'home' | 'map';

export interface GameState {
  screen: Screen;
  progress: Progress;
}

export type GameAction = { type: 'goTo'; screen: Screen } | { type: 'toggleSound' };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'goTo':
      return { ...state, screen: action.screen };
    case 'toggleSound':
      return { ...state, progress: { ...state.progress, soundOn: !state.progress.soundOn } };
  }
}
