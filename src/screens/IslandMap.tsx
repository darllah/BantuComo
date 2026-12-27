import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Button } from '../components/Button';
import { Cloud } from '../components/Cloud';
import { Komo } from '../components/Komo';
import { Stars } from '../components/Stars';
import { TargetBar } from '../components/TargetBar';
import { levels } from '../data/levels';
import { successScore, totalStars } from '../game/stars';
import type { Level, Progress } from '../game/types';
import { RegionArt } from '../icons/regions';
import { BackIcon, BookIcon, LockIcon, StarIcon } from '../icons/ui';
import { playSound } from '../lib/sound';
import './IslandMap.css';

interface IslandMapProps {
  progress: Progress;
  onBack: () => void;
  onOpenBook: () => void;
  onOpenScore: () => void;
  onSelectLevel: (levelId: number) => void;
}

/** Titik tengah tiap wilayah dalam persen, dari bawah (Level 1) ke atas (Level 5). */
const positions = [
  { x: 29, y: 89 },
  { x: 71, y: 70 },
  { x: 29, y: 50.5 },
  { x: 71, y: 31 },
  { x: 32, y: 11.5 },
];

const routePath = positions
  .map(({ x, y }, index) => {
    if (index === 0) return `M${x} ${y}`;
    const previous = positions[index - 1];
    const middleY = (previous.y + y) / 2;
    return `C${previous.x} ${middleY} ${x} ${middleY} ${x} ${y}`;
  })
  .join('');

export function IslandMap({ progress, onBack, onOpenBook, onOpenScore, onSelectLevel }: IslandMapProps) {
  const activeLevel = levels.find((level) => level.id === progress.unlockedLevel);
  const starCount = totalStars(progress.stars);
  const [message, setMessage] = useState(
    activeLevel ? `Ketuk ${activeLevel.name} untuk mulai!` : 'Semua wilayah sudah aman!',
  );
  const [nudgedLevel, setNudgedLevel] = useState<number>();

  function selectLevel(level: Level) {
    if (level.id > progress.unlockedLevel) {
      playSound('wrong');
      setNudgedLevel(level.id);
      setMessage(`Masih terkunci. Selesaikan ${levels[level.id - 2].name} dulu, ya!`);
      return;
    }
    playSound('tap');
    onSelectLevel(level.id);
  }

  return (
    <main className="screen map">
      <div className="map__scenery" aria-hidden="true">
        <SeaPattern />
        <Cloud className="map__cloud map__cloud--1" />
        <Cloud className="map__cloud map__cloud--2" />
        <Cloud className="map__cloud map__cloud--3" />
      </div>

      <div className="map__column">
        <header className="map__header">
          <Button variant="icon" label="Kembali ke beranda" onClick={onBack}>
            <BackIcon />
          </Button>
          <h1 className="map__title">Peta Pulau</h1>
          <p className="map__total" aria-label={`${starCount} bintang terkumpul`}>
            <StarIcon />
            <span>{starCount}</span>
          </p>
        </header>

        <div className="map__target">
          <TargetBar score={successScore(starCount, levels.length * 3)} onClick={onOpenScore} />
        </div>

        <div className="map__board">
          <svg className="map__route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={routePath} />
            <path className="map__route-dash" d={routePath} />
          </svg>
          <ol>
            {levels.map((level, index) => (
              <Region
                key={level.id}
                level={level}
                position={positions[index]}
                status={getStatus(level.id, progress)}
                stars={progress.stars[level.id]}
                nudged={nudgedLevel === level.id}
                onNudgeEnd={() => setNudgedLevel(undefined)}
                onSelect={() => selectLevel(level)}
              />
            ))}
          </ol>
        </div>

        <footer className="map__footer">
          <p className="map__message" role="status">
            {message}
          </p>
          <Button variant="icon" label="Buka Buku Stiker" onClick={onOpenBook}>
            <BookIcon />
          </Button>
        </footer>
      </div>
    </main>
  );
}

type RegionStatus = 'locked' | 'active' | 'done';

function getStatus(levelId: number, progress: Progress): RegionStatus {
  if (levelId > progress.unlockedLevel) return 'locked';
  return progress.stars[levelId] ? 'done' : 'active';
}

const statusLabels: Record<RegionStatus, string> = {
  locked: 'terkunci',
  active: 'siap dimainkan',
  done: 'selesai',
};

interface RegionProps {
  level: Level;
  position: { x: number; y: number };
  status: RegionStatus;
  stars?: number;
  nudged: boolean;
  onNudgeEnd: () => void;
  onSelect: () => void;
}

function Region({ level, position, status, stars, nudged, onNudgeEnd, onSelect }: RegionProps) {
  const side = position.x < 50 ? 'left' : 'right';
  return (
    <li
      className={`region region--${status} region--${side}`}
      style={{ '--x': `${position.x}%`, '--y': `${position.y}%` } as CSSProperties}
    >
      <button
        type="button"
        className={`region__button ${nudged ? 'region__button--nudged' : ''}`}
        aria-label={`Level ${level.id}, ${level.name}, ${statusLabels[status]}${stars ? `, ${stars} bintang` : ''}`}
        onClick={onSelect}
        onAnimationEnd={(event) => event.target === event.currentTarget && onNudgeEnd()}
      >
        {status === 'active' && <span className="region__ripple" />}
        <span className="region__art">
          <RegionArt levelId={level.id} />
        </span>
        {status === 'locked' && (
          <span className="region__lock">
            <LockIcon />
          </span>
        )}
        {stars && (
          <span className="region__stars">
            <Stars count={stars} />
          </span>
        )}
        <span className="region__name">
          <span className="region__number">{level.id}</span>
          {level.name}
        </span>
      </button>
      {status === 'active' && (
        <div className="region__komo" aria-hidden="true">
          <Komo />
        </div>
      )}
    </li>
  );
}

function SeaPattern() {
  return (
    <svg className="map__sea">
      <pattern id="map-ripples" width="180" height="150" patternUnits="userSpaceOnUse">
        <path
          d="M20 34q9-9 18 0t18 0M112 82q9-9 18 0t18 0M40 122q7-7 14 0t14 0"
          fill="none"
          stroke="var(--white)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.3"
        />
      </pattern>
      <rect width="100%" height="100%" fill="url(#map-ripples)" />
    </svg>
  );
}
