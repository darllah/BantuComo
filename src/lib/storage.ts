import type { Progress } from '../game/types';

const STORAGE_KEY = 'bantu-komo-progress';

const defaultProgress: Progress = { unlockedLevel: 1, stars: {}, soundOn: true };

export function loadProgress(): Progress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultProgress, ...JSON.parse(saved) } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Penyimpanan penuh atau diblokir: gim tetap jalan tanpa menyimpan.
  }
}
