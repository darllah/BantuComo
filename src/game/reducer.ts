import { levels } from '../data/levels';
import { calcStars } from './stars';
import type { Level, Progress } from './types';

export type Screen = 'home' | 'map' | 'scene' | 'bag' | 'sticker' | 'book' | 'score' | 'certificate';

/** Satu kali bermain satu level. */
export interface LevelRun {
  levelId: number;
  sceneIndex: number;
  /** Kartu yang sedang ditampilkan reaksinya. */
  pickedId?: string;
  /** Kartu salah pada kejadian ini. */
  wrongIds: string[];
  firstTryCount: number;
}

export interface GameState {
  screen: Screen;
  progress: Progress;
  run?: LevelRun;
}

export type GameAction =
  | { type: 'goTo'; screen: Screen }
  | { type: 'toggleSound' }
  | { type: 'startLevel'; levelId: number }
  | { type: 'pick'; choiceId: string }
  | { type: 'closeReaction' }
  | { type: 'finishBag' };

export function getLevel(levelId: number): Level {
  return levels[levelId - 1];
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'goTo':
      return { ...state, screen: action.screen };
    case 'toggleSound':
      return { ...state, progress: { ...state.progress, soundOn: !state.progress.soundOn } };
    case 'startLevel':
      if (action.levelId > state.progress.unlockedLevel) return state;
      return {
        ...state,
        screen: 'scene',
        run: { levelId: action.levelId, sceneIndex: 0, wrongIds: [], firstTryCount: 0 },
      };
    case 'pick':
      if (!state.run || state.run.pickedId || state.run.wrongIds.includes(action.choiceId)) return state;
      return { ...state, run: { ...state.run, pickedId: action.choiceId } };
    case 'closeReaction':
      return closeReaction(state);
    case 'finishBag':
      return finishBag(state);
  }
}

function closeReaction(state: GameState): GameState {
  const { run } = state;
  if (!run?.pickedId) return state;

  const level = getLevel(run.levelId);
  const picked = level.scenes[run.sceneIndex].choices.find((choice) => choice.id === run.pickedId);

  if (!picked?.correct) {
    return { ...state, run: { ...run, pickedId: undefined, wrongIds: [...run.wrongIds, run.pickedId] } };
  }

  const firstTryCount = run.firstTryCount + (run.wrongIds.length === 0 ? 1 : 0);
  const nextIndex = run.sceneIndex + 1;
  const isLastScene = nextIndex === level.scenes.length;

  return {
    ...state,
    screen: isLastScene ? 'bag' : 'scene',
    run: {
      ...run,
      firstTryCount,
      sceneIndex: isLastScene ? run.sceneIndex : nextIndex,
      pickedId: undefined,
      wrongIds: [],
    },
  };
}

function finishBag(state: GameState): GameState {
  const { run, progress } = state;
  if (!run || state.screen !== 'bag') return state;

  const { levelId } = run;
  const best = Math.max(progress.stars[levelId] ?? 0, calcStars(run.firstTryCount));

  return {
    ...state,
    screen: 'sticker',
    progress: {
      ...progress,
      stars: { ...progress.stars, [levelId]: best },
      unlockedLevel: Math.max(progress.unlockedLevel, Math.min(levelId + 1, levels.length)),
    },
  };
}
