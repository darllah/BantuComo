import { useId } from 'react';
import './SeaWaves.css';

/** Tiga baris ombak selebar layar. Setiap gelombang selebar 80px supaya geraknya menyambung. */
export function SeaWaves() {
  const id = useId();
  return (
    <div className="sea-waves" aria-hidden="true">
      {[1, 2, 3].map((row) => (
        <svg key={row} className={`sea-waves__row sea-waves__row--${row}`}>
          <pattern id={`${id}-${row}`} width="80" height="140" patternUnits="userSpaceOnUse">
            <path className="sea-waves__water" d="M-80 14q20-18 40 0t40 0 40 0 40 0 40 0 40 0v130H-80z" />
            <path className="sea-waves__foam" d="M-80 14q20-18 40 0t40 0 40 0 40 0 40 0 40 0" />
          </pattern>
          <rect width="100%" height="140" fill={`url(#${id}-${row})`} />
        </svg>
      ))}
    </div>
  );
}
