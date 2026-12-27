import { useEffect } from 'react';
import { Button } from '../components/Button';
import { Sticker } from '../components/Sticker';
import { levels } from '../data/levels';
import { StarIcon } from '../icons/ui';
import { successScore } from '../game/stars';
import { playSound } from '../lib/sound';
import './Rewards.css';

const emergencyNumbers = [
  { number: '112', label: 'Darurat' },
  { number: '113', label: 'Pemadam' },
  { number: '115', label: 'SAR' },
  { number: '119', label: 'Ambulans' },
];

export function Certificate({ totalStars, onPlayAgain }: { totalStars: number; onPlayAgain: () => void }) {
  useEffect(() => playSound('sticker'), []);

  return (
    <main className="screen rewards">
      <div className="rewards__column rewards__column--center">
        <div className="certificate">
          <h1 className="rewards__title">Sertifikat Siaga</h1>
          <p>Kamu sudah membantu Komo di semua pulau!</p>
          <p className="certificate__total">
            <StarIcon />
            <span>
              {totalStars}/{levels.length * 3}
            </span>
          </p>
          <p className="certificate__score">
            Indeks keberhasilan: {successScore(totalStars, levels.length * 3)}/100
          </p>
          <ul className="certificate__stickers">
            {levels.map((level) => (
              <li key={level.id}>
                <Sticker level={level} earned />
              </li>
            ))}
          </ul>
          <h2>Nomor darurat</h2>
          <dl className="certificate__numbers">
            {emergencyNumbers.map(({ number, label }) => (
              <div key={number}>
                <dt>{number}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Button onClick={onPlayAgain}>MAIN LAGI</Button>
      </div>
    </main>
  );
}
