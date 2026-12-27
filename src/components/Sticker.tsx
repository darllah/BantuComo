import type { CSSProperties } from 'react';
import type { Level } from '../game/types';
import { RegionArt } from '../icons/regions';
import { LockIcon } from '../icons/ui';
import { Komo } from './Komo';
import './Sticker.css';

const designs: Record<string, { title: string; color: string }> = {
  StickerQuake: { title: 'Jagoan Gempa', color: '#FFE08A' },
  StickerFlood: { title: 'Jagoan Banjir', color: '#9BD8E6' },
  StickerVolcano: { title: 'Jagoan Erupsi', color: '#F5B7A0' },
  StickerFire: { title: 'Jagoan Asap', color: '#C9CDE8' },
  StickerChemical: { title: 'Jagoan Kimia', color: '#D9FF9E' },
};

export function getStickerTitle(level: Level): string {
  return designs[level.sticker].title;
}

export function Sticker({ level, earned }: { level: Level; earned: boolean }) {
  const { title, color } = designs[level.sticker];
  return (
    <figure className={`sticker ${earned ? '' : 'sticker--locked'}`} style={{ '--tint': color } as CSSProperties}>
      <div className="sticker__disc">
        {earned ? (
          <>
            <div className="sticker__komo">
              <Komo />
            </div>
            <span className="sticker__badge">
              <RegionArt levelId={level.id} />
            </span>
          </>
        ) : (
          <span className="sticker__lock">
            <LockIcon />
          </span>
        )}
      </div>
      <figcaption>{earned ? title : 'Belum didapat'}</figcaption>
    </figure>
  );
}
