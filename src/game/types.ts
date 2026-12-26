export interface Choice {
  id: string;
  label: string;
  icon: string;
  correct: boolean;
  feedback: string;
}

export interface Scene {
  id: string;
  prompt: string;
  effect: 'shake' | 'water' | 'ash' | 'smoke' | 'gas';
  choices: Choice[];
}

export interface Item {
  id: string;
  label: string;
  icon: string;
  essential: boolean;
}

export interface Level {
  id: number;
  name: string;
  sticker: string;
  scenes: Scene[];
  items: Item[];
}

export interface Progress {
  unlockedLevel: number;
  stars: Record<number, number>;
  soundOn: boolean;
}
