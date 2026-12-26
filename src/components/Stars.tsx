import { StarIcon } from '../icons/ui';
import './Stars.css';

const MAX_STARS = 3;

export function Stars({ count }: { count: number }) {
  return (
    <span className="stars" role="img" aria-label={`${count} dari ${MAX_STARS} bintang`}>
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <StarIcon key={index} filled={index < count} />
      ))}
    </span>
  );
}
