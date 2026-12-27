import { Button } from '../components/Button';
import { Stars } from '../components/Stars';
import { levels } from '../data/levels';
import { successScore, TARGET_SCORE, totalStars } from '../game/stars';
import type { Progress } from '../game/types';
import { BackIcon } from '../icons/ui';
import './Rewards.css';
import './ScoreBoard.css';

function getPraise(score: number): string {
  if (score === 100) return 'Sempurna!';
  if (score >= 80) return 'Hebat!';
  if (score >= 50) return 'Bagus!';
  if (score > 0) return 'Terus berlatih, ya!';
  return 'Ayo mulai main!';
}

export function ScoreBoard({ progress, onBack }: { progress: Progress; onBack: () => void }) {
  const score = successScore(totalStars(progress.stars), levels.length * 3);

  return (
    <main className="screen rewards">
      <div className="rewards__column">
        <header className="rewards__header">
          <Button variant="icon" label="Kembali ke peta" onClick={onBack}>
            <BackIcon />
          </Button>
          <h1 className="rewards__title">Papan Skor</h1>
        </header>

        <section className="score__index">
          <h2>Indeks Keberhasilan</h2>
          <p className="score__number">
            <strong>{score}</strong>
            <span>/100</span>
          </p>
          <div className="score__bar" aria-hidden="true">
            <span style={{ width: `${score}%` }} />
          </div>
          <p className="score__praise">{getPraise(score)}</p>
          <p className="score__target">
            {score >= TARGET_SCORE
              ? 'Target tercapai!'
              : `Target ${TARGET_SCORE}: kurang ${TARGET_SCORE - score} lagi.`}
          </p>
        </section>

        <ol className="score__list">
          {levels.map((level) => {
            const stars = progress.stars[level.id] ?? 0;
            return (
              <li key={level.id}>
                <span className="score__level">{level.id}</span>
                <span className="score__name">
                  {level.name}
                  {stars > 0 ? <Stars count={stars} /> : <small>Belum dimainkan</small>}
                </span>
                <span className="score__points">{successScore(stars, 3)}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
