import { TARGET_SCORE } from '../game/stars';
import { TrophyIcon } from '../icons/ui';
import './TargetBar.css';

export function TargetBar({ score, onClick }: { score: number; onClick?: () => void }) {
  const reached = score >= TARGET_SCORE;
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag className={`target ${reached ? 'target--reached' : ''}`} {...(onClick && { type: 'button', onClick })}>
      <TrophyIcon />
      <span className="target__body">
        <span className="target__text">
          <span>{reached ? 'Target tercapai!' : `Target skor ${TARGET_SCORE}`}</span>
          <span>
            {score}/{TARGET_SCORE}
          </span>
        </span>
        <span className="target__track" aria-hidden="true">
          <span style={{ width: `${score}%` }} />
        </span>
      </span>
    </Tag>
  );
}
