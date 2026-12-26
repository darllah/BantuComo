import type { ReactNode } from 'react';

/** Alas pulau yang sama untuk semua wilayah. */
function Island({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 180 120" aria-hidden="true">
      <ellipse cx="90" cy="94" rx="88" ry="24" fill="var(--white)" opacity="0.5" />
      <g stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 84c0 18 34 30 76 30s76-12 76-30z" fill="var(--brick-dark)" />
        <path d="M12 82c0-15 34-24 78-24s78 9 78 24-34 22-78 22-78-7-78-22z" fill="var(--brick)" />
        <path d="M24 78c0-11 28-17 66-17s66 6 66 17-28 15-66 15-66-4-66-15z" fill="var(--btn)" />
        {children}
      </g>
    </svg>
  );
}

function QuakeIsland() {
  return (
    <Island>
      <g transform="rotate(-9 74 78)">
        <path d="M48 44h54v36H48z" fill="var(--white)" />
        <path d="M38 47l37-31 37 31z" fill="var(--tongue)" />
        <path d="M66 80V60h16v20z" fill="var(--navy)" />
        <path d="M96 44l-7 10 8 6-6 9" fill="none" strokeWidth="3.5" />
      </g>
      <path d="M92 88l12-9 8 6 14-9" fill="none" />
      <path d="M24 42q-7 9 0 18M14 36q-11 15 0 30M124 36q7 9 0 18M134 30q11 15 0 30" fill="none" />
    </Island>
  );
}

function FloodIsland() {
  return (
    <Island>
      <path d="M30 80c0-9 24-13 60-13s60 4 60 13-24 11-60 11-60-2-60-11z" fill="var(--water)" />
      <path d="M62 56v26M112 56v26" strokeWidth="7" />
      <path d="M54 30h66v29H54z" fill="var(--brick)" />
      <path d="M44 34l43-24 43 24z" fill="var(--coin)" />
      <path d="M80 59V43h15v16z" fill="var(--navy)" />
      <path d="M40 78q6-5 12 0M72 82q7-5 14 0M122 79q6-5 12 0" fill="none" stroke="var(--white)" />
      <path d="M144 80V52M152 80V60M136 80V62" stroke="var(--btn-dark)" strokeWidth="5" />
      <path d="M144 58V48" stroke="var(--brick-dark)" strokeWidth="9" />
    </Island>
  );
}

function VolcanoIsland() {
  return (
    <Island>
      <path d="M68 20a11 11 0 0 1 8-17 15 15 0 0 1 27 1 10 10 0 0 1 6 18z" fill="var(--white)" />
      <path d="M36 82l34-53q20 10 40 0l34 53q-54 14-108 0z" fill="#7C5A7E" />
      <path d="M70 29q20 10 40 0l12 19q-7 9-12-2-7 24-15 4-5-7-10 3-6 14-13-2-6 8-14-3z" fill="var(--coin)" />
      <path d="M58 72l8-10M116 74l-6-9" fill="none" />
    </Island>
  );
}

function ForestIsland() {
  return (
    <Island>
      <path d="M126 66q-12-12 0-22t0-22M144 70q-10-10 0-19t0-19" fill="none" stroke="var(--white)" strokeWidth="8" />
      <g>
        <path d="M50 72v12M108 72v12M80 70v18" strokeWidth="9" />
        <path d="M50 24L30 52h9L26 74h48L61 52h9z" fill="var(--btn-dark)" />
        <path d="M108 28L90 54h8L86 75h44l-12-21h8z" fill="var(--btn-dark)" />
        <path d="M80 8L58 40h10L50 72h60L92 40h10z" fill="var(--btn-light)" />
      </g>
      <path d="M130 88c-12 0-14-12-6-20 0 5 4 5 4 1 0-5 2-8 6-10 0 8 9 11 9 19 0 6-5 10-13 10z" fill="var(--coin)" />
    </Island>
  );
}

function FactoryIsland() {
  return (
    <Island>
      <path d="M44 24a9 9 0 0 1 3-15 12 12 0 0 1 22-2 9 9 0 0 1 3 17z" fill="var(--lime)" />
      <path d="M50 52l3-26h12l3 26z" fill="var(--tongue)" />
      <path d="M42 82V50h20v10l20-13v13l20-13v13l20-13v35z" fill="#B9C3E6" />
      <path d="M56 70h8M76 70h8M96 70h8" stroke="var(--navy)" strokeWidth="8" strokeLinecap="butt" />
      <path d="M126 66h22v22h-22z" fill="var(--coin)" />
      <path d="M126 73h22M126 81h22" strokeWidth="3" />
    </Island>
  );
}

const regionArt = [QuakeIsland, FloodIsland, VolcanoIsland, ForestIsland, FactoryIsland];

export function RegionArt({ levelId }: { levelId: number }) {
  const Art = regionArt[levelId - 1];
  return <Art />;
}
