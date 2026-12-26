import type { CSSProperties } from 'react';
import { Helmet } from './Komo';
import './Logo.css';

const letters = [
  { char: 'K', rotate: -7, y: 6 },
  { char: 'O', rotate: 4, y: -2 },
  { char: 'M', rotate: -2, y: 2 },
  { char: 'O', rotate: 5, y: -2 },
  { char: '!', rotate: 11, y: 2 },
];

const HELMET_LETTER = 3;

export function Logo() {
  return (
    <h1 className="logo" aria-label="Bantu Komo!">
      <span className="logo__ribbon" aria-hidden="true">
        BANTU
      </span>
      <span className="logo__name" aria-hidden="true">
        {letters.map(({ char, rotate, y }, index) => (
          <span
            key={index}
            className="logo__letter"
            data-char={char}
            style={{ '--rotate': `${rotate}deg`, '--y': `${y}px` } as CSSProperties}
          >
            {char}
            {index === HELMET_LETTER && (
              <svg className="logo__helmet" viewBox="33 2 194 104">
                <Helmet />
              </svg>
            )}
          </span>
        ))}
      </span>
    </h1>
  );
}
