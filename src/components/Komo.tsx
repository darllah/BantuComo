import type { CSSProperties, ReactNode } from 'react';
import './Komo.css';

export type Mood = 'idle' | 'panic' | 'happy' | 'oops';

interface KomoProps {
  mood?: Mood;
  /** Melambai dengan tangan kanan, hanya untuk mood idle. */
  waving?: boolean;
}

const descriptions: Record<Mood, string> = {
  idle: 'Komo tersenyum',
  panic: 'Komo panik',
  happy: 'Komo melompat senang',
  oops: 'Komo cemong dan helmnya miring',
};

export function Komo({ mood = 'idle', waving = false }: KomoProps) {
  const isWaving = waving && mood === 'idle';

  return (
    <svg
      viewBox="0 0 260 300"
      className={`komo komo--${mood}`}
      role="img"
      aria-label={isWaving ? 'Komo melambaikan tangan' : descriptions[mood]}
    >
      <ellipse className="komo__shadow" cx="126" cy="287" rx="74" ry="10" />
      <g className="komo__figure">
        <Tail />
        <Body />
        <g className="komo__head">
          <Head />
          <Eyes mood={mood} />
          <Mouth mood={mood} />
          {mood === 'oops' && <Soot />}
          <g className="komo__helmet">
            <Helmet />
          </g>
        </g>
        <Arms mood={mood} waving={isWaving} />
      </g>
      {mood === 'panic' && <Sweat />}
      {mood === 'happy' && <Coins />}
    </svg>
  );
}

function Tail() {
  return (
    <g>
      <path className="komo__skin" d="M104 268C62 284 14 268 14 226c0-24 14-38 26-34 13 4 6 17 6 28 0 18 24 22 54 4z" />
      <path className="komo__mark" d="M15 214l17 5M18 240l19-7M34 258l14-15M58 268l8-18" />
    </g>
  );
}

function Body() {
  return (
    <g>
      <g className="komo__skin">
        <ellipse cx="103" cy="277" rx="25" ry="13" />
        <ellipse cx="157" cy="277" rx="25" ry="13" />
        <path d="M92 194c-14 38-10 80 38 80s52-42 38-80z" />
      </g>
      <path d="M130 200c-24 0-28 66 0 66s24-66 0-66z" fill="var(--skin-light)" />
      <path className="komo__mark" d="M115 226q15 6 30 0M115 242q15 6 30 0" />
      <path className="komo__claw" d="M88 281v5M101 283v5M114 281v5M146 281v5M159 283v5M172 281v5" />
    </g>
  );
}

function Head() {
  return (
    <g>
      <path className="komo__skin" d="M130 46c62 0 88 40 88 82 0 50-38 80-88 80s-88-30-88-80c0-42 26-82 88-82z" />
      <path
        d="M130 132c40 0 66 12 64 34-3 24-34 35-64 35s-61-11-64-35c-2-22 24-34 64-34z"
        fill="var(--skin-light)"
      />
      <g fill="var(--skin-dark)">
        <circle cx="56" cy="132" r="5" />
        <circle cx="54" cy="148" r="3.5" />
        <circle cx="64" cy="146" r="3" />
        <circle cx="204" cy="132" r="5" />
        <circle cx="206" cy="148" r="3.5" />
        <circle cx="196" cy="146" r="3" />
      </g>
      <g fill="var(--brick)" opacity="0.75">
        <ellipse cx="76" cy="160" rx="11" ry="7" />
        <ellipse cx="184" cy="160" rx="11" ry="7" />
      </g>
      <g fill="var(--ink)">
        <ellipse cx="119" cy="150" rx="4" ry="5" transform="rotate(20 119 150)" />
        <ellipse cx="141" cy="150" rx="4" ry="5" transform="rotate(-20 141 150)" />
      </g>
    </g>
  );
}

function Eyes({ mood }: { mood: Mood }) {
  if (mood === 'happy') {
    return <path className="komo__line" d="M72 128q21-32 42 0M146 128q21-32 42 0" />;
  }
  if (mood === 'panic') {
    return (
      <g className="komo__eyes">
        <Eye x={92} rx={29} ry={34} pupil={8} />
        <Eye x={168} rx={29} ry={34} pupil={8} />
      </g>
    );
  }
  if (mood === 'oops') {
    return (
      <g>
        <Eye x={92} rx={24} ry={27} pupil={11} lookY={-7} />
        <path className="komo__line" d="M184 106l-28 13 28 13" />
      </g>
    );
  }
  return (
    <g className="komo__eyes">
      <Eye x={92} rx={25} ry={28} pupil={16} lookX={3} />
      <Eye x={168} rx={25} ry={28} pupil={16} lookX={-3} />
    </g>
  );
}

interface EyeProps {
  x: number;
  rx: number;
  ry: number;
  pupil: number;
  lookX?: number;
  lookY?: number;
}

function Eye({ x, rx, ry, pupil, lookX = 0, lookY = 2 }: EyeProps) {
  const cx = x + lookX;
  const cy = 118 + lookY;
  return (
    <g>
      <ellipse cx={x} cy="118" rx={rx} ry={ry} fill="var(--white)" stroke="var(--ink)" strokeWidth="6" />
      <circle cx={cx} cy={cy} r={pupil} fill="var(--ink)" />
      <circle cx={cx + pupil * 0.35} cy={cy - pupil * 0.4} r={pupil * 0.36} fill="var(--white)" />
      <circle cx={cx - pupil * 0.4} cy={cy + pupil * 0.4} r={pupil * 0.18} fill="var(--white)" />
    </g>
  );
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'happy':
      return (
        <g>
          <path d="M94 164q36 9 72 0-3 34-36 34t-36-34z" fill="var(--navy)" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M112 190q18-15 36 0-18 9-36 0z" fill="var(--tongue)" />
        </g>
      );
    case 'panic':
      return (
        <g>
          <path d="M102 184q0-20 28-20t28 20q0 12-9 8t-19 0-19 0-9-8z" fill="var(--navy)" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M114 171q16-5 32 0" stroke="var(--white)" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'oops':
      return <path className="komo__line" d="M102 180q9-12 19 0t19 0 18-2" />;
    case 'idle':
      return (
        <g>
          <path
            className="komo__tongue"
            d="M125 180v13l-6 9 11-4 11 4-6-9v-13z"
            fill="var(--tongue)"
            stroke="var(--ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path className="komo__line" d="M94 166q36 28 72 0" />
        </g>
      );
  }
}

function Soot() {
  return (
    <g fill="var(--ink)">
      <path opacity="0.62" d="M58 146q8-10 18-3 13-3 13 8 7 9-5 13-9 8-17 0-13 0-11-9-4-5 2-9z" />
      <path opacity="0.62" d="M160 152q9-9 17-2 12-2 11 7 5 9-6 11-9 7-15 0-12 0-9-8-4-4 2-8z" />
      <path opacity="0.45" d="M112 128q7-8 14-2 11-1 9 7 1 8-9 7-8 5-12-2-8-4-2-10z" />
    </g>
  );
}

/** Dipakai juga sebagai hiasan logo. Digambar di area 36,2 sampai 224,102. */
export function Helmet() {
  return (
    <g stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M58 84C56 34 88 8 130 8s74 26 72 76z" fill="var(--coin)" />
      <path d="M74 66c1-20 9-32 22-40" fill="none" stroke="var(--coin-light)" strokeWidth="8" />
      <path d="M112 84l3-68q15-14 30 0l3 68z" fill="var(--coin-light)" />
      <path d="M39 87c0-14 34-16 91-16s91 2 91 16-32 9-91 9-91 5-91-9z" fill="var(--coin)" />
      <circle cx="130" cy="52" r="15" fill="var(--white)" strokeWidth="5" />
      <path d="M130 59V46M124 51l6-6 6 6" fill="none" stroke="var(--btn-dark)" strokeWidth="4.5" />
    </g>
  );
}

function Arms({ mood, waving }: { mood: Mood; waving: boolean }) {
  switch (mood) {
    case 'panic':
      return (
        <g>
          <Arm arm="M96 214Q54 226 50 186" hand={[50, 176]} fingers={[[44, 160], [58, 160], [68, 170]]} />
          <Arm arm="M164 214q42 12 46-28" hand={[210, 176]} fingers={[[216, 160], [202, 160], [192, 170]]} />
        </g>
      );
    case 'happy':
      return (
        <g>
          <Arm arm="M96 212Q66 220 58 240" hand={[56, 242]} fingers={[[44, 250], [54, 257], [66, 253]]} />
          <Arm arm="M164 214q34 10 50-10" hand={[218, 194]} fingers={[[212, 170]]}>
            <path className="komo__mark" d="M222 186h10M224 194h10M222 202h9" stroke="var(--ink)" />
          </Arm>
        </g>
      );
    case 'oops':
      return (
        <g>
          <Arm arm="M96 214q-30 16-46 0" hand={[42, 208]} fingers={[[26, 204], [32, 194], [46, 192]]} />
          <Arm arm="M164 214q30 16 46 0" hand={[218, 208]} fingers={[[234, 204], [228, 194], [214, 192]]} />
        </g>
      );
    case 'idle':
      return (
        <g>
          <Arm arm="M96 212q-24 14-22 32" hand={[75, 246]} fingers={[[64, 254], [74, 261], [86, 256]]} />
          {waving ? (
            <g className="komo__wave">
              <Arm arm="M164 216q38 4 54-26" hand={[222, 180]} fingers={[[210, 163], [225, 159], [240, 167]]} />
            </g>
          ) : (
            <Arm arm="M164 212q24 14 22 32" hand={[185, 246]} fingers={[[196, 254], [186, 261], [174, 256]]} />
          )}
        </g>
      );
  }
}

interface ArmProps {
  arm: string;
  hand: [number, number];
  fingers: [number, number][];
  children?: ReactNode;
}

/** Garis luar didapat dari menggambar bentuk yang sama dua kali: tinta tebal, lalu kulit. */
function Arm({ arm, hand: [x, y], fingers, children }: ArmProps) {
  const fingerPath = fingers.map(([fx, fy]) => `M${x} ${y}L${fx} ${fy}`).join('');
  return (
    <g fill="none" strokeLinecap="round">
      <g stroke="var(--ink)">
        <path d={arm} strokeWidth="29" />
        <path d={fingerPath} strokeWidth="19" />
        <circle cx={x} cy={y} r="17" fill="var(--ink)" stroke="none" />
      </g>
      <g stroke="var(--skin)">
        <path d={arm} strokeWidth="17" />
        <path d={fingerPath} strokeWidth="8" />
        <circle cx={x} cy={y} r="11.5" fill="var(--skin)" stroke="none" />
      </g>
      {children}
    </g>
  );
}

function Sweat() {
  const drops = [
    { x: 24, y: 74, delay: '0s' },
    { x: 236, y: 66, delay: '-0.35s' },
    { x: 18, y: 124, delay: '-0.6s' },
    { x: 244, y: 118, delay: '-0.15s' },
  ];
  return (
    <g fill="var(--water)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round">
      {drops.map(({ x, y, delay }) => (
        <path
          key={`${x}-${y}`}
          className="komo__sweat"
          style={{ animationDelay: delay }}
          d={`M${x} ${y}q11 15 0 22q-11-7 0-22z`}
        />
      ))}
    </g>
  );
}

function Coins() {
  const directions = [
    [-104, -60],
    [-74, -104],
    [-24, -122],
    [30, -118],
    [78, -98],
    [104, -52],
  ];
  return (
    <g>
      {directions.map(([dx, dy], index) => (
        <g
          key={dx}
          className="komo__coin"
          style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${index * 60}ms` } as CSSProperties}
        >
          <ellipse cx="130" cy="140" rx="11" ry="13" fill="var(--coin)" stroke="var(--ink)" strokeWidth="4" />
          <path d="M130 134v12" stroke="var(--coin-light)" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}
