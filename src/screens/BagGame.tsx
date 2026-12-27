import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { shuffle } from '../game/shuffle';
import type { Item, Level } from '../game/types';
import { Icon } from '../icons';
import { BackIcon } from '../icons/ui';
import { playSound } from '../lib/sound';
import './BagGame.css';

const DURATION_MS = 20_000;
const TICK_MS = 100;

interface BagGameProps {
  level: Level;
  onFinish: () => void;
  onExit: () => void;
}

export function BagGame({ level, onFinish, onExit }: BagGameProps) {
  const [items] = useState(() => shuffle(level.items));
  const [packed, setPacked] = useState<Item[]>([]);
  const [rejected, setRejected] = useState({ id: '', count: 0 });
  const [msLeft, setMsLeft] = useState(DURATION_MS);

  const needed = items.filter((item) => item.essential).length;
  const isFull = packed.length === needed;
  const isOver = isFull || msLeft <= 0;

  // Waktu hanya berjalan saat tab terlihat.
  useEffect(() => {
    if (isOver) return;
    const timer = setInterval(() => {
      if (!document.hidden) setMsLeft((value) => value - TICK_MS);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [isOver]);

  function tap(item: Item) {
    if (isOver || packed.includes(item)) return;
    if (item.essential) {
      playSound('correct');
      setPacked([...packed, item]);
      setRejected({ id: '', count: 0 });
    } else {
      playSound('wrong');
      setRejected({ id: item.id, count: rejected.count + 1 });
    }
  }

  function getMessage() {
    if (isFull) return 'Hebat, tas sudah siap!';
    if (isOver) return 'Waktu habis! Yang bercentang wajib dibawa.';
    const wrongItem = items.find((item) => item.id === rejected.id);
    if (wrongItem) return `✕ ${wrongItem.label} tidak perlu.`;
    const last = packed.at(-1);
    return last ? `✓ ${last.label} masuk tas!` : `Masukkan ${needed} barang penting.`;
  }

  const seconds = Math.ceil(Math.max(0, msLeft) / 1000);

  return (
    <main className="screen bag">
      <div className="bag__column">
        <header className="bag__header">
          <Button variant="icon" label="Kembali ke peta" onClick={onExit}>
            <BackIcon />
          </Button>
          <h1 className="bag__title">Isi Tas Siaga</h1>
          <p className="bag__time" role="timer" aria-label={`Sisa ${seconds} detik`}>
            <span>{seconds}</span>
          </p>
        </header>

        <div className="bag__meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0, msLeft) / DURATION_MS})` }} />
        </div>

        <div className="bag__pack">
          <ol className="bag__slots" aria-label={`${packed.length} dari ${needed} barang di tas`}>
            {Array.from({ length: needed }, (_, index) => (
              <li key={index}>{packed[index] && <Icon name={packed[index].icon} />}</li>
            ))}
          </ol>
        </div>

        <p className="bag__message" role="status">
          {getMessage()}
        </p>

        <ul className="bag__items">
          {items.map((item) => {
            const isPacked = packed.includes(item);
            const isRevealed = isOver && item.essential;
            const isRejected = rejected.id === item.id;
            const classes = ['bag-item', isPacked && 'bag-item--packed', isRevealed && 'bag-item--revealed'];
            return (
              <li key={item.id}>
                <button
                  // Key berganti supaya animasi memantul diputar ulang tiap ketukan.
                  key={isRejected ? rejected.count : 0}
                  type="button"
                  className={[...classes, isRejected && 'bag-item--rejected'].filter(Boolean).join(' ')}
                  data-item={item.id}
                  aria-disabled={isOver || isPacked}
                  autoFocus={isRejected}
                  onClick={() => tap(item)}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                  {(isPacked || isRevealed) && (
                    <span className="bag-item__check" role="img" aria-label="barang penting">
                      ✓
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="bag__action">{isOver && <Button onClick={onFinish}>LANJUT</Button>}</div>
      </div>
    </main>
  );
}
