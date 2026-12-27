import { Button } from '../components/Button';
import { Stars } from '../components/Stars';
import { Sticker } from '../components/Sticker';
import { levels } from '../data/levels';
import type { Progress } from '../game/types';
import { BackIcon } from '../icons/ui';
import './Rewards.css';

export function StickerBook({ progress, onBack }: { progress: Progress; onBack: () => void }) {
  return (
    <main className="screen rewards">
      <div className="rewards__column">
        <header className="rewards__header">
          <Button variant="icon" label="Kembali ke peta" onClick={onBack}>
            <BackIcon />
          </Button>
          <h1 className="rewards__title">Buku Stiker</h1>
        </header>
        <ul className="rewards__book">
          {levels.map((level) => (
            <li key={level.id}>
              <Sticker level={level} earned={Boolean(progress.stars[level.id])} />
              {progress.stars[level.id] && <Stars count={progress.stars[level.id]} />}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
