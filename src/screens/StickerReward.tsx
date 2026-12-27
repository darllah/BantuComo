import { useEffect } from 'react';
import { Button } from '../components/Button';
import { Stars } from '../components/Stars';
import { getStickerTitle, Sticker } from '../components/Sticker';
import type { Level } from '../game/types';
import { playSound } from '../lib/sound';
import './Rewards.css';

interface StickerRewardProps {
  level: Level;
  stars: number;
  actionLabel: string;
  onDone: () => void;
}

export function StickerReward({ level, stars, actionLabel, onDone }: StickerRewardProps) {
  useEffect(() => playSound('sticker'), []);

  return (
    <main className="screen rewards">
      <div className="rewards__column rewards__column--center">
        <h1 className="rewards__title">Stiker {getStickerTitle(level)}!</h1>
        <div className="rewards__prize">
          <Sticker level={level} earned />
        </div>
        <div className="rewards__stars">
          <Stars count={stars} />
        </div>
        <Button onClick={onDone}>{actionLabel}</Button>
      </div>
    </main>
  );
}
