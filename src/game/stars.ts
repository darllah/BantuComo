/** 3 benar pada percobaan pertama = 3 bintang; 2 = 2 bintang; 0 atau 1 = 1 bintang. */
export function calcStars(firstTryCount: number): number {
  return Math.max(1, Math.min(3, firstTryCount));
}

export function totalStars(stars: Record<number, number>): number {
  return Object.values(stars).reduce((sum, count) => sum + count, 0);
}

export const TARGET_SCORE = 100;

/** Indeks keberhasilan 0–100: bintang yang didapat dibanding bintang maksimum. */
export function successScore(stars: number, maxStars: number): number {
  return Math.round((stars / maxStars) * 100);
}
