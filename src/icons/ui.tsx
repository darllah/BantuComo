const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke}>
      <path d="M4 12v8h5l8 6V6l-8 6z" fill="currentColor" />
      {on ? <path d="M21.5 12q3 4 0 8M25.5 8q6 8 0 16" /> : <path d="M22 12l7 8M29 12l-7 8" />}
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke} strokeWidth={5}>
      <path d="M19 7l-9 9 9 9" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg viewBox="0 0 32 36" aria-hidden="true" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M9 17v-6a7 7 0 0 1 14 0v6" fill="none" strokeWidth="9" />
      <path d="M9 17v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--white)" strokeWidth="3" />
      <rect x="3" y="15" width="26" height="19" rx="5" fill="var(--coin)" />
      <path d="M16 22v5" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 3l4 8.300 9 1.200-6.600 6.300 1.700 9L16 23.400 7.900 27.800l1.700-9L3 12.500l9-1.200z"
        fill={filled ? 'var(--coin)' : 'var(--navy)'}
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BookIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke}>
      <path d="M16 8Q10 3 3 6v20q7-3 13 2 6-5 13-2V6q-7-3-13 2zv20" />
      <path
        d="M22.5 11l1.3 2.7 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4z"
        fill="var(--coin)"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function TrophyIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...stroke}>
      <path d="M9 4h14v8a7 7 0 0 1-14 0z" fill="var(--coin)" />
      <path d="M9 7H4q0 8 7 8M23 7h5q0 8-7 8M16 19v6M10 28h12" />
    </svg>
  );
}
