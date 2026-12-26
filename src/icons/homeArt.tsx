/** Pulau di cakrawala: pabrik, gunung api, dan hutan. Tanpa garis luar supaya terasa jauh. */
export function DistantIsland() {
  return (
    <svg viewBox="0 0 900 300" overflow="visible" aria-hidden="true">
      <g className="home__plume">
        <circle cx="430" cy="52" r="24" fill="#E9FFC4" />
        <circle cx="462" cy="34" r="30" fill="#E9FFC4" />
        <circle cx="494" cy="50" r="20" fill="#E9FFC4" />
      </g>
      <path d="M40 300q90-120 210-104 60-50 130-30 120-30 220 24 150-20 260 110z" fill="#62C27A" />
      <path d="M270 300L410 92q12-14 26-6 18 8 34 0 16-8 28 6l146 208z" fill="#3F9C86" />
      <path d="M470 86q16-8 28 6l146 208H500q26-120-30-214z" fill="#2F8084" />
      <path d="M410 92q12-14 26-6 18 8 34 0 16-8 28 6l22 32q-14 16-24-2-10 40-22 4-10-12-20 6-10 26-22-4-14 16-44-4z" fill="var(--coin)" />
      <path d="M494 88l26 36q-14 16-24-2-6 24-14 18 8-22 0-52z" fill="var(--brick)" />
      <g>
        <path d="M112 300V184h26v32l34-26v26l34-26v26l34-26v110z" fill="#2F8084" />
        <path d="M118 184l3-54h12l3 54z" fill="#3F9C86" />
        <g fill="var(--lime)">
          <rect x="150" y="236" width="14" height="16" rx="2" />
          <rect x="180" y="236" width="14" height="16" rx="2" />
          <rect x="210" y="236" width="14" height="16" rx="2" />
        </g>
      </g>
      <g fill="#2F8084">
        <path d="M690 300l-34-2 24-40h-14l24-38h-12l28-46 28 46h-12l24 38h-14l24 40z" />
        <path d="M770 300l-30-2 20-34h-12l22-34h-10l24-38 24 38h-10l22 34h-12l20 36z" fill="#3F9C86" />
      </g>
      <path d="M0 300q60-46 150-34 110-24 220 4 130-22 240 2 150-16 290 28z" fill="#8EDB7C" />
    </svg>
  );
}

export function PalmTree() {
  return (
    <svg viewBox="0 0 220 340" className="home__palm" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M84 336q24-110 6-226l24-6q30 116 14 232z" fill="var(--brick)" />
        <path d="M100 150l22-6M106 190l22-3M106 232l24-1M102 274l26 1" fill="none" stroke="var(--brick-dark)" />
        <g fill="var(--btn)">
          <path d="M102 104Q60 40 8 66q34 6 38 28 30-6 56 10z" />
          <path d="M102 104Q110 30 168 22q-22 24-12 42-34 8-54 40z" />
          <path d="M102 104q64-44 112 0-34-2-44 18-34-20-68-18z" />
        </g>
        <g fill="var(--btn-dark)">
          <path d="M102 104q-70 0-84 62 26-20 44-10 8-34 40-52z" />
          <path d="M102 104q64 16 66 74-20-24-38-16-2-34-28-58z" />
        </g>
        <circle cx="92" cy="116" r="12" fill="var(--brick-dark)" />
        <circle cx="114" cy="118" r="12" fill="var(--brick-dark)" />
      </g>
    </svg>
  );
}

export function EvacuationSign() {
  return (
    <svg viewBox="0 0 220 260" className="home__sign" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M100 120h20v136h-20z" fill="var(--brick)" />
        <path d="M20 22h132l52 52-52 52H20q-8 0-8-8V30q0-8 8-8z" fill="var(--btn-dark)" />
        <path d="M44 104l44-56 22 26 12-14 32 44z" fill="var(--white)" />
        <path d="M70 72l18-24 18 22-10 6-8-8-8 10z" fill="var(--lime)" strokeWidth="4" />
        <path d="M150 202l22-62h14l22 62z" fill="var(--coin)" transform="translate(-6 36)" />
        <path d="M154 212h38M160 194h26" stroke="var(--white)" strokeWidth="8" />
        <path d="M130 240h84v16h-84z" fill="var(--coin)" />
      </g>
    </svg>
  );
}
