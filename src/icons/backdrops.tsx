import type { ReactNode } from 'react';

// Latar tiap kejadian. Kanvas 360x300 yang menempel di bawah; bagian tengah lapang untuk Komo.
// Dinding dan langit digambar jauh melewati kanvas supaya adegan tinggi tetap terisi.

const W = 'var(--white)';

function Indoor({ wall, floor, children }: { wall: string; floor: string; children: ReactNode }) {
  return (
    <>
      <path d="M-400-800h1160v1060H-400z" fill={wall} stroke="none" />
      <path d="M-400 250h1160v200H-400z" fill={floor} />
      {children}
    </>
  );
}

function Outdoor({ sky, ground, children }: { sky: string; ground: string; children: ReactNode }) {
  return (
    <>
      <path d="M-400-800h1160v1060H-400z" fill={sky} stroke="none" />
      <path d="M-400 250q110-10 220 0t220 0 220 0 220 0 220 0v200H-400z" fill={ground} />
      {children}
    </>
  );
}

const Window = ({ x, y, glass = 'var(--water)' }: { x: number; y: number; glass?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0h76v70H0z" fill={glass} />
    <path d="M38 0v70M0 35h76" />
    <path d="M-6 72h88" strokeWidth="8" />
  </g>
);

const Door = ({ x, fill = 'var(--brick)' }: { x: number; fill?: string }) => (
  <g transform={`translate(${x} 100)`}>
    <path d="M0 0h72v150H0z" fill={fill} />
    <path d="M12 14h48v48H12zM12 76h48v60H12z" stroke="var(--brick-dark)" />
    <circle cx="14" cy="78" r="6" fill="var(--coin)" />
  </g>
);

const Table = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 190)`}>
    <path d="M10 10v60M90 10v60" strokeWidth="11" stroke="var(--brick-dark)" />
    <path d="M0 0h100v14H0z" fill="var(--brick)" />
  </g>
);

const Tree = ({ x, fill = 'var(--btn-dark)' }: { x: number; fill?: string }) => (
  <g transform={`translate(${x} 80)`}>
    <path d="M30 120v54" strokeWidth="14" />
    <path d="M30 0L4 60h14L0 100h18L6 134h48L42 100h18L42 60h14z" fill={fill} />
  </g>
);

const House = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M8 40h84v70H8z" fill={W} />
    <path d="M0 42L50 0l50 42z" fill="var(--tongue)" />
    <path d="M38 110V72h24v38z" fill="var(--navy)" />
    <path d="M16 56h16v16H16zM68 56h16v16H68z" fill="var(--water)" />
  </g>
);

const Volcano = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 60)`}>
    <path d="M30 30a26 26 0 0 1 24-30 32 32 0 0 1 56 8 22 22 0 0 1 6 34z" fill="#8B889E" />
    <path d="M0 196L48 62q22 12 46 0l52 134z" fill="#7C5A7E" />
    <path d="M48 62q22 12 46 0l14 36q-12 16-18-4-8 40-22 6-10 14-18 0z" fill="var(--coin)" />
  </g>
);

const scenes: Record<string, () => ReactNode> = {
  bedroom: () => (
    <Indoor wall="#F6D9A8" floor="var(--brick)">
      <Window x={250} y={40} />
      <path d="M30 70h80v10H30z" fill="var(--brick-dark)" />
      <path d="M40 40h16v30H40zM58 46h14v24H58z" fill="var(--tongue)" />
      <path d="M84 52l20 6-6 14-18-6z" fill="var(--btn)" />
      <path d="M10 196h100v54H10z" fill="var(--water)" />
      <path d="M2 150h16v106H2z" fill="var(--brick-dark)" />
      <path d="M22 180h34v18H22z" fill={W} />
      <Table x={244} />
    </Indoor>
  ),
  exit: () => (
    <Indoor wall="#C9D3F2" floor="#8D97C4">
      <path d="M24 70h90v180H24z" fill="#B9C3E6" />
      <path d="M34 84h70v166H34zM69 84v166" fill={W} />
      <path d="M54 76l6-9 6 9M74 67l6 9 6-9" />
      <Door x={250} fill="var(--btn-dark)" />
      <path d="M258 62h56v30h-56z" fill="var(--btn-dark)" />
      <path d="M268 88v-8h10v-8h10v-8h14" stroke={W} strokeWidth="5" />
    </Indoor>
  ),
  beach: () => (
    <Outdoor sky="#BDEFFF" ground="var(--coin-light)">
      <path d="M-40 160C30 150 50 70 130 80c-40 14-24 50 8 50 30 40 120 34 262 34v100H-40z" fill="var(--water)" />
      <path d="M-20 200q30-14 60 0t60 0M220 196q30-14 60 0t60 0" stroke={W} />
      <path d="M252 250l40-110q30-20 68 0v110z" fill="var(--btn)" />
      <path d="M296 140v-40M296 100h34l-8 10 8 10h-34" fill="var(--coin)" />
    </Outdoor>
  ),
  floodRoad: () => (
    <Outdoor sky="#AFC4E8" ground="#6E6A86">
      <House x={-4} y={120} />
      <path d="M290 250v-90" strokeWidth="9" />
      <path d="M290 112l38 34-38 34-38-34z" fill="var(--coin)" />
      <path d="M272 150q9-10 18 0t18 0" />
      <path d="M40 40l-8 20M110 20l-8 20M250 40l-8 20M320 24l-8 20M190 18l-8 20" stroke="var(--water-dark)" />
    </Outdoor>
  ),
  floodHouse: () => (
    <Indoor wall="#F6D9A8" floor="var(--brick)">
      <Window x={36} y={60} glass="#8FA3C9" />
      <path d="M270 66h56v76h-56z" fill="#B9C3E6" />
      <path d="M282 80h32v46h-32z" fill={W} />
      <path d="M298 116V98" strokeWidth="14" />
      <path d="M292 142v78q0 12-26 12" />
      <path d="M22 210h80v30H22zM28 240v14M96 240v14M22 210v-24h80v24" fill="var(--tongue)" />
    </Indoor>
  ),
  slope: () => (
    <Outdoor sky="#AFC4E8" ground="var(--btn)">
      <path d="M-40 30q130 10 180 110t160 110H-40z" fill="var(--brick)" />
      <path d="M20 90l40 34-12 30 30 26" stroke="var(--brick-dark)" strokeWidth="8" />
      <g fill="var(--brick-dark)">
        <circle cx="40" cy="62" r="18" />
        <circle cx="96" cy="118" r="24" />
        <circle cx="54" cy="190" r="14" />
      </g>
      <path d="M54 30l18 16M112 72l18 14M122 148l20 8" />
      <Tree x={288} />
    </Outdoor>
  ),
  ashStreet: () => (
    <Outdoor sky="#B7B3C6" ground="#8B889E">
      <Volcano x={200} />
      <House x={6} y={140} />
    </Outdoor>
  ),
  ashHouse: () => (
    <Indoor wall="#F6D9A8" floor="var(--brick)">
      <Window x={34} y={70} glass="#B7B3C6" />
      <path d="M34 70l-26 12v66l26-8zM110 70l26 12v66l-26-8z" fill="var(--water)" />
      <Door x={262} fill="#B7B3C6" />
      <path d="M262 100l-30 14v150l30-14z" fill="var(--brick)" />
    </Indoor>
  ),
  evacuate: () => (
    <Outdoor sky="#B7B3C6" ground="var(--brick)">
      <Volcano x={-40} />
      <path d="M128 260q30-40 0-60t20-40" stroke="var(--water)" strokeWidth="18" />
      <path d="M298 250v-80" strokeWidth="10" />
      <path d="M262 126h62l22 24-22 24h-62z" fill="var(--btn-dark)" />
      <path d="M276 150h42M306 138l12 12-12 12" stroke={W} strokeWidth="6" />
    </Outdoor>
  ),
  smokeRoom: () => (
    <Indoor wall="#E8C39A" floor="var(--brick-dark)">
      <Window x={30} y={90} glass="var(--coin)" />
      <Table x={6} />
      <path d="M270 80h66v170h-66z" fill="var(--brick)" />
      <path d="M303 80v170M295 160v20M311 160v20" />
      <path d="M350 250c-24-10-4-26-10-48 24 12 36 34 10 48z" fill="var(--tongue)" />
    </Indoor>
  ),
  closedDoor: () => (
    <Indoor wall="#E8C39A" floor="var(--brick-dark)">
      <Door x={250} />
      <path d="M250 262q10-18 20 0 8-20 20 0 10-22 20 0 8-16 12 0" fill="var(--coin)" />
      <path d="M40 90h66v52H40z" fill={W} />
      <path d="M46 136l20-26 14 16 10-8 12 18z" fill="var(--btn)" />
      <path d="M32 196h50v54H32z" fill="var(--brick)" />
    </Indoor>
  ),
  haze: () => (
    <Indoor wall="#D9F0C4" floor="var(--brick)">
      <Window x={36} y={60} glass="#A79C92" />
      <Window x={248} y={60} glass="#A79C92" />
      <path d="M16 200h90v40H16zM16 200v-30h90v30M24 240v14M98 240v14" fill="var(--water)" />
      <path d="M284 250v-44M262 206h44l-8-34h-28z" fill="var(--coin)" />
    </Indoor>
  ),
  gasLeak: () => (
    <Outdoor sky="#D5EBC0" ground="#8D97C4">
      <path d="M-10 250v-96l40 22v-22l40 22v-22l40 22v74z" fill="#B9C3E6" />
      <path d="M4 160l5-96h24l5 108z" fill="var(--tongue)" />
      <path d="M20 66a20 20 0 0 1 24-30 28 28 0 0 1 48 6 18 18 0 0 1-4 32z" fill="#D6EB28" />
      <path d="M262 150h84v100h-84z" fill={W} />
      <path d="M262 150q42-30 84 0M262 180h84M262 214h84" fill={W} />
      <path d="M300 40h50M286 62h44M306 84h40" />
    </Outdoor>
  ),
  chemicalSpill: () => (
    <Indoor wall="#C9D3F2" floor="#8D97C4">
      <path d="M22 80h96v10H22z" fill="var(--brick)" />
      <path d="M36 80V50h18v30zM66 80l12-34h8v-12h8v12h8l12 34z" fill="#D6EB28" />
      <path d="M236 180h120v24q-8 26-60 26t-60-26z" fill={W} />
      <path d="M284 230h24v20h-24z" fill="#B9C3E6" />
      <path d="M326 178v-52q0-18-30-14v14" strokeWidth="11" />
      <path d="M326 178v-52q0-18-30-14v14" stroke="#B9C3E6" strokeWidth="5" />
    </Indoor>
  ),
  shelter: () => (
    <Indoor wall="#F6D9A8" floor="var(--brick)">
      <Window x={36} y={64} glass="#D6EB28" />
      <Door x={260} />
      <path d="M20 190h90v14H20zM30 204v46M100 204v46" fill="var(--brick)" />
      <path d="M36 158h56v32H36z" fill="var(--coin)" />
      <circle cx="54" cy="174" r="10" fill={W} />
      <path d="M72 168h12M72 180h12M84 158l18-24" />
    </Indoor>
  ),
};

export function Backdrop({ sceneId }: { sceneId: string }) {
  return (
    <svg viewBox="10 0 340 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {scenes[sceneId]?.()}
      </g>
    </svg>
  );
}
