import type { Choice } from '../game/types';
import { Icon } from '../icons';
import './ChoiceCard.css';

interface ChoiceCardProps {
  choice: Choice;
  /** Sudah dicoba dan salah: meredup dan tidak bisa dipilih lagi. */
  tried: boolean;
  onPick: () => void;
}

export function ChoiceCard({ choice, tried, onPick }: ChoiceCardProps) {
  return (
    // aria-disabled, bukan disabled, supaya fokus keyboard tidak hilang.
    <button
      type="button"
      className="choice"
      data-choice={choice.id}
      aria-disabled={tried}
      onClick={() => !tried && onPick()}
    >
      <span className="choice__face">
        <span className="choice__art">
          <Icon name={choice.icon} />
        </span>
        <span className="choice__label">{choice.label}</span>
        {tried && <span className="choice__tried">✕ Bukan</span>}
      </span>
    </button>
  );
}
