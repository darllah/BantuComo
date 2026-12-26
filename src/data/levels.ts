import type { Level } from '../game/types';

// scenes dan items diisi di tahap 3 (Level 1) dan tahap 6 (Level 2 sampai 5).
export const levels: Level[] = [
  { id: 1, name: 'Pulau Goyang', sticker: 'StickerQuake', scenes: [], items: [] },
  { id: 2, name: 'Rawa Basah', sticker: 'StickerFlood', scenes: [], items: [] },
  { id: 3, name: 'Gunung Bara', sticker: 'StickerVolcano', scenes: [], items: [] },
  { id: 4, name: 'Hutan Asap', sticker: 'StickerFire', scenes: [], items: [] },
  { id: 5, name: 'Kota Pabrik', sticker: 'StickerChemical', scenes: [], items: [] },
];
