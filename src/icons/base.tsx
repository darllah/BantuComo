import type { ReactNode } from 'react';

/** Kanvas 64x64 dengan garis luar tinta, dipakai semua ikon kartu dan barang. */
export function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  );
}

/** Komo mini: titik (0,0) ada di tengah wajah. */
export function MiniKomo({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <circle cy="2" r="11" fill="var(--skin)" />
      <ellipse cy="7" rx="7" ry="4" fill="var(--skin-light)" stroke="none" />
      <circle cx="-4.5" cy="1" r="2.3" fill="var(--ink)" stroke="none" />
      <circle cx="4.5" cy="1" r="2.3" fill="var(--ink)" stroke="none" />
      <path d="M-3 8q3 2 6 0" strokeWidth="1.8" />
      <path d="M-11-4c0-15 22-15 22 0z" fill="var(--coin)" />
      <path d="M-14-4h28" strokeWidth="4" />
    </g>
  );
}

/** Panah tebal bergaris luar. `d` adalah garisnya, `head` ujungnya. */
export function Arrow({ d, head, color = 'var(--btn)' }: { d: string; head: string; color?: string }) {
  return (
    <g>
      <path d={d} strokeWidth="9" />
      <path d={head} fill={color} />
      <path d={d} stroke={color} strokeWidth="4" />
    </g>
  );
}
