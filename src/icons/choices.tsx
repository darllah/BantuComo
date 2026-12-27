import { Arrow, Art, MiniKomo } from './base';

// Level 1: gempa dan tsunami
export const UnderTable = () => (
  <Art>
    <MiniKomo x={32} y={43} />
    <path d="M10 25v34M54 25v34" strokeWidth="7" stroke="var(--brick-dark)" />
    <path d="M4 17h56v9H4z" fill="var(--brick)" />
    <path d="M17 6l5 5M46 4l-3 7M32 3v7" />
  </Art>
);

const Lift = () => (
  <>
    <path d="M22 8h38v52H22z" fill="#B9C3E6" />
    <path d="M28 16h26v44H28zM41 16v44" fill="var(--white)" />
    <path d="M35 12l3-3 3 3M43 9l3 3 3-3" strokeWidth="2" />
  </>
);

export const RunToLift = () => (
  <Art>
    <Lift />
    <MiniKomo x={14} y={38} s={0.85} tilt={14} />
    <path d="M2 46h5M1 54h9M10 52l-3 8M18 51l5 7" />
  </Art>
);

export const UseLift = () => (
  <Art>
    <Lift />
    <MiniKomo x={12} y={44} s={0.85} />
    <circle cx="14" cy="22" r="7" fill="var(--coin)" />
    <circle cx="14" cy="22" r="2" fill="var(--ink)" />
  </Art>
);

export const NearWindow = () => (
  <Art>
    <path d="M24 6h36v40H24z" fill="var(--water)" />
    <path d="M42 6v40M24 26h36" />
    <path d="M42 8l-5 10 8 6-6 9 3 11" stroke="var(--white)" />
    <path d="M22 48h40" strokeWidth="5" />
    <MiniKomo x={17} y={44} />
  </Art>
);

export const EmergencyStairs = () => (
  <Art>
    <path d="M4 60V48h14V36h14V24h14V12h14v48z" fill="#B9C3E6" />
    <MiniKomo x={14} y={28} s={0.85} />
    <path d="M36 3h16v13H36z" fill="var(--btn-dark)" />
    <path d="M40 9.500h8M45 6l3 3.500-3 3.500" stroke="var(--white)" />
  </Art>
);

export const JumpBalcony = () => (
  <Art>
    <path d="M38 4h22v56H38z" fill="var(--brick)" />
    <path d="M24 28h36M26 16h34v12M26 16v12M36 16v12M48 16v12" />
    <MiniKomo x={17} y={36} s={0.9} tilt={-30} />
    <path d="M10 15v8M19 12v9M6 56h24" />
  </Art>
);

export const HighGround = () => (
  <Art>
    <path d="M2 60l26-34q4-5 8 0l26 34z" fill="var(--btn)" />
    <path d="M2 60q6-7 12 0t12 0" fill="var(--water)" />
    <MiniKomo x={31} y={17} s={0.9} />
    <Arrow d="M51 36V14" head="M44 16l7-11 7 11z" color="var(--coin)" />
  </Art>
);

export const WatchSea = () => (
  <Art>
    <path d="M28 46C28 22 40 8 58 10c-12 4-10 14-2 16-8 1-6 14 6 16v4z" fill="var(--water)" />
    <path d="M2 46h60v14H2z" fill="var(--coin-light)" />
    <MiniKomo x={16} y={40} />
    <path d="M32 37l8-4M33 43h9" />
  </Art>
);

export const WaitSiren = () => (
  <Art>
    <path d="M12 26v34M7 60h10" strokeWidth="4" />
    <path d="M5 12h8l12-8v26l-12-8H5z" fill="var(--tongue)" />
    <path d="M31 11q4 6 0 12M37 7q7 10 0 20" />
    <MiniKomo x={44} y={45} />
    <path d="M55 27q6 0 4 5l-3 2v3M56 41v.500" />
  </Art>
);

// Level 2: banjir dan longsor
const Flood = () => (
  <path d="M2 46q8-7 15 0t15 0 15 0 15 0v14H2z" fill="var(--water)" />
);

export const TurnBack = () => (
  <Art>
    <Flood />
    <MiniKomo x={17} y={31} />
    <Arrow d="M50 40V22c0-14-20-14-20-2" head="M24 17h12l-6 10z" />
  </Art>
);

export const PushThrough = () => (
  <Art>
    <MiniKomo x={28} y={36} tilt={12} />
    <Flood />
    <path d="M44 30l12-3M45 39h14M6 34l6 3" />
  </Art>
);

export const SwimAcross = () => (
  <Art>
    <MiniKomo x={32} y={38} tilt={-8} />
    <path d="M14 46c-10-10-2-24 8-18" strokeWidth="7" />
    <path d="M14 46c-10-10-2-24 8-18" stroke="var(--skin)" strokeWidth="3" />
    <Flood />
    <path d="M46 34h13M50 26l8-4" />
  </Art>
);

export const PowerOff = () => (
  <Art>
    <path d="M4 8h24v32H4z" fill="#B9C3E6" />
    <path d="M10 14h12v20H10z" fill="var(--white)" />
    <path d="M16 30v-7" strokeWidth="7" />
    <path d="M28 60V48h11V36h11V24h11v36z" fill="var(--brick)" />
    <Arrow d="M36 26l13-13" head="M43 8l13-2-2 13z" />
  </Art>
);

export const UnplugInWater = () => (
  <Art>
    <path d="M40 8h20v28H40z" fill="var(--white)" />
    <path d="M46 18v4M54 18v4" />
    <path d="M12 30c0 22 36 22 38-2" />
    <path d="M6 22h12v10H6zM9 22v-7M15 22v-7" fill="var(--coin)" />
    <Flood />
    <path d="M28 25l-4 9h7l-4 9" fill="var(--coin)" />
  </Art>
);

export const LeaveOn = () => (
  <Art>
    <circle cx="32" cy="22" r="15" fill="var(--coin-light)" />
    <path d="M25 36h14v10H25z" fill="#B9C3E6" />
    <path d="M27 22l5 6 5-6M32 28v8" />
    <path d="M8 22H2M62 22h-6M13 6l4 4M51 6l-4 4" />
    <Flood />
  </Art>
);

const Hill = () => <path d="M2 60V8q22 4 30 22t30 24v6z" fill="var(--brick)" />;
const Rock = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="6" fill="var(--brick-dark)" />;

export const RunSideways = () => (
  <Art>
    <path d="M2 4q26 6 30 56H2z" fill="var(--brick)" />
    <Rock x={14} y={30} />
    <Rock x={20} y={48} />
    <MiniKomo x={47} y={45} s={0.95} />
    <Arrow d="M32 20h18" head="M48 12l12 8-12 8z" />
  </Art>
);

export const RunDownhill = () => (
  <Art>
    <Hill />
    <Rock x={16} y={18} />
    <MiniKomo x={42} y={34} s={0.85} tilt={32} />
    <path d="M26 24l6 3M24 32l6 2" />
  </Art>
);

export const GoLook = () => (
  <Art>
    <Hill />
    <Rock x={20} y={24} />
    <MiniKomo x={46} y={44} s={0.9} />
    <circle cx="36" cy="32" r="9" fill="var(--white)" fillOpacity="0.8" />
    <path d="M42 39l8 8" strokeWidth="4" />
  </Art>
);

// Level 3: erupsi
export const MaskGoggles = () => (
  <Art>
    <MiniKomo x={32} y={32} s={2} />
    <path d="M17 29h30" />
    <circle cx="23" cy="33" r="7" fill="var(--water)" fillOpacity="0.55" />
    <circle cx="41" cy="33" r="7" fill="var(--water)" fillOpacity="0.55" />
    <path d="M21 44q11-7 22 0l-3 11q-8 6-16 0z" fill="var(--white)" />
  </Art>
);

export const ContactLens = () => (
  <Art>
    <path d="M4 26q18-22 38 0-20 22-38 0z" fill="var(--white)" />
    <circle cx="23" cy="26" r="8" fill="var(--ink)" />
    <circle cx="26" cy="23" r="2.5" fill="var(--white)" stroke="none" />
    <path d="M36 46q11 18 22 0-11 8-22 0z" fill="var(--water)" />
    <path d="M47 38v-8M43 34l4 4 4-4" />
  </Art>
);

export const NoProtection = () => (
  <Art>
    <MiniKomo x={32} y={40} s={1.6} />
    <g fill="#8B889E">
      <circle cx="10" cy="12" r="4" />
      <circle cx="24" cy="6" r="3" />
      <circle cx="52" cy="10" r="4.500" />
      <circle cx="56" cy="30" r="3" />
      <circle cx="8" cy="34" r="3" />
    </g>
  </Art>
);

export const CloseUp = () => (
  <Art>
    <path d="M6 8h24v52H6z" fill="var(--brick)" />
    <circle cx="24" cy="36" r="2.5" fill="var(--coin)" />
    <path d="M36 12h24v24H36z" fill="var(--water)" />
    <path d="M48 12v24M36 24h24" />
    <Arrow d="M56 50H42" head="M44 43l-10 7 10 7z" />
  </Art>
);

export const OpenAll = () => (
  <Art>
    <path d="M16 10h32v44H16z" fill="#8B889E" />
    <path d="M16 10L3 16v44l13-6zM48 10l13 6v44l-13-6z" fill="var(--brick)" />
    <path d="M24 24h6M34 36h8M26 46h8" />
  </Art>
);

export const FanAsh = () => (
  <Art>
    <path d="M22 40L4 16q18-18 36 0z" fill="var(--coin)" />
    <path d="M22 40L13 9M22 40V5M22 40L32 9M22 40v18" />
    <path d="M44 26q8 4 14 0M42 38q9 5 18 0" />
    <circle cx="52" cy="14" r="4" fill="#8B889E" />
    <circle cx="44" cy="52" r="5" fill="#8B889E" />
  </Art>
);

export const EvacRoute = () => (
  <Art>
    <path d="M29 34h7v28h-7z" fill="var(--brick)" />
    <path d="M6 6h40l14 15-14 15H6z" fill="var(--btn-dark)" />
    <circle cx="19" cy="14" r="3.500" fill="var(--white)" stroke="none" />
    <path d="M22 19l-6 8M20 21l8 2M16 27l-5 4M17 26l7 4v5" stroke="var(--white)" />
    <path d="M32 21h16M42 15l6 6-6 6" stroke="var(--white)" strokeWidth="3.500" />
  </Art>
);

export const Riverside = () => (
  <Art>
    <path d="M2 20q14-10 24 0L20 62H2zM62 20q-14-10-24 0l8 42h16z" fill="var(--btn)" />
    <path d="M26 20h12l8 42H20z" fill="var(--water)" />
    <path d="M29 34h6M27 48h9" stroke="var(--white)" />
    <MiniKomo x={11} y={34} s={0.8} />
  </Art>
);

export const ToCrater = () => (
  <Art>
    <path d="M12 60l16-36h18l16 36z" fill="#7C5A7E" />
    <path d="M28 24h18l5 11q-4 5-7-1-3 14-8 2-4 8-11-4z" fill="var(--coin)" />
    <path d="M30 17q-6-10 5-12 8-6 12 3 9 3 2 10z" fill="#B9C3E6" />
    <MiniKomo x={12} y={46} s={0.8} />
    <path d="M14 30l9-7M16 22h8v8" />
  </Art>
);

// Level 4: kebakaran
const Smoke = () => (
  <path d="M2 2h60v18q-6 8-15 2-8 9-17 1-10 8-18 0-6 4-10-1z" fill="#8B889E" />
);

export const CrawlLow = () => (
  <Art>
    <Smoke />
    <path d="M6 52c2-12 28-12 32-2v6H10z" fill="var(--skin)" />
    <path d="M12 56v4M28 56v4" strokeWidth="5" />
    <MiniKomo x={45} y={47} />
  </Art>
);

export const RunUpright = () => (
  <Art>
    <MiniKomo x={34} y={26} tilt={10} />
    <path d="M27 37q-6 10 1 14l12-2q5-9-2-13z" fill="var(--skin)" />
    <path d="M29 50l-9 10M39 49l7 11M8 36h11M6 46h12" />
    <Smoke />
  </Art>
);

export const HideCloset = () => (
  <Art>
    <path d="M10 6h44v52H10z" fill="var(--brick)" />
    <path d="M32 9v46" />
    <path d="M13 9h19v46H13z" fill="var(--navy)" />
    <MiniKomo x={22} y={36} s={0.75} />
    <path d="M38 28v8M14 58v4M50 58v4" strokeWidth="4" />
  </Art>
);

const Door = () => (
  <>
    <path d="M30 4h30v58H30z" fill="var(--brick)" />
    <path d="M36 10h18v18H36zM36 36h18v20H36z" stroke="var(--brick-dark)" />
    <circle cx="36" cy="33" r="3" fill="var(--coin)" />
  </>
);

export const FeelDoor = () => (
  <Art>
    <Door />
    <path d="M4 52l14-16V18q4-6 7 0v10l1-14q5-5 7 1l-1 24q-2 14-16 18z" fill="var(--skin)" />
    <path d="M22 30v10M28 28v12" strokeWidth="1.8" />
  </Art>
);

export const OpenDoor = () => (
  <Art>
    <path d="M28 4h32v58H28z" fill="var(--coin)" />
    <path d="M28 4l18 8v42l-18 8z" fill="var(--brick)" />
    <circle cx="33" cy="34" r="3" fill="var(--coin-light)" />
    <MiniKomo x={14} y={38} />
    <path d="M52 54c-6-6 0-10 0-18 8 6 10 14 4 18z" fill="var(--tongue)" />
  </Art>
);

export const KickDoor = () => (
  <Art>
    <Door />
    <MiniKomo x={12} y={24} s={0.9} tilt={-15} />
    <path d="M10 36l8 12 16-4" strokeWidth="9" />
    <path d="M10 36l8 12 16-4" stroke="var(--skin)" strokeWidth="4" />
    <path d="M36 52l5 6M40 45h8M34 34l4-6" />
  </Art>
);

const House = () => (
  <>
    <path d="M8 30h48v30H8z" fill="var(--white)" />
    <path d="M2 32L32 6l30 26z" fill="var(--tongue)" />
  </>
);

export const StayInside = () => (
  <Art>
    <House />
    <path d="M19 33h26v24H19z" fill="var(--coin-light)" />
    <MiniKomo x={32} y={47} s={0.8} />
  </Art>
);

export const PlayBall = () => (
  <Art>
    <MiniKomo x={20} y={38} />
    <circle cx="44" cy="46" r="13" fill="var(--white)" />
    <path d="M44 40l6 4-2 7h-8l-2-7z" fill="var(--ink)" />
    <path d="M4 14q10-10 20 0t20 0 18 0" stroke="#8B889E" strokeWidth="6" />
  </Art>
);

export const BurnTrash = () => (
  <Art>
    <path d="M34 26c-12-10 2-12-6-22 16 4 8 14 16 16 2-6 6-6 6-9 10 12 4 22-6 22z" fill="var(--coin)" />
    <path d="M14 32h38l-5 28H19z" fill="#B9C3E6" />
    <path d="M25 38v16M33 38v16M41 38v16" />
  </Art>
);

// Level 5: bahan kimia
const Cloud = () => (
  <path d="M6 30a9 9 0 0 1 2-17 13 13 0 0 1 22-4 10 10 0 0 1 12 14 9 9 0 0 1-8 8z" fill="#D6EB28" />
);

export const StepAside = () => (
  <Art>
    <Cloud />
    <MiniKomo x={45} y={47} />
    <Arrow d="M8 48h16" head="M22 40l12 8-12 8z" />
    <path d="M46 12h14M46 20h10" />
  </Art>
);

export const TakePhoto = () => (
  <Art>
    <Cloud />
    <MiniKomo x={46} y={38} />
    <path d="M12 42h26v18H12z" fill="#B9C3E6" />
    <path d="M17 42l3-5h9l3 5" fill="#B9C3E6" />
    <circle cx="25" cy="51" r="6" fill="var(--water)" />
  </Art>
);

export const Basement = () => (
  <Art>
    <path d="M2 22h60v40H2z" fill="var(--brick-dark)" />
    <path d="M10 22h42v10H38v10H24v10H10z" fill="var(--navy)" />
    <path d="M14 22V10l12-7 12 7v12z" fill="var(--white)" />
    <MiniKomo x={44} y={47} s={0.85} />
    <Arrow d="M52 8v18" head="M45 24l7 10 7-10z" color="var(--coin)" />
  </Art>
);

export const Rinse = () => (
  <Art>
    <path d="M10 4h22q8 0 8 8v6H30v-5H10z" fill="#B9C3E6" />
    <path d="M31 20h8l2 24H29z" fill="var(--water)" />
    <path d="M4 40h24q4-6 12-4l16 4q6 8-2 10l-20 2q-4 8-14 6H4z" fill="var(--skin)" />
    <circle cx="51" cy="16" r="11" fill="var(--white)" />
    <path d="M51 10v6l5 3" />
  </Art>
);

export const Toothpaste = () => (
  <Art>
    <path d="M6 44L34 8l14 12-28 36z" fill="var(--white)" />
    <path d="M17 30l14 12M22 24l14 12" stroke="var(--tongue)" strokeWidth="4" />
    <path d="M34 8l5-6 14 12-5 6z" fill="var(--btn)" />
    <path d="M14 56q10 8 20-2t18 2" stroke="var(--water)" strokeWidth="6" />
  </Art>
);

export const RubCloth = () => (
  <Art>
    <path d="M4 40h30q10 0 20 6v10H4z" fill="var(--skin)" />
    <path d="M18 18l28-6 8 26-14 8-6-5-12 6z" fill="var(--tongue)" />
    <path d="M26 22l4 14M37 20l4 14" />
    <path d="M8 26h8M6 18l8 3M58 16l-4 6" />
  </Art>
);

export const SealAndListen = () => (
  <Art>
    <path d="M4 4h32v34H4z" fill="var(--water)" />
    <path d="M20 4v34M4 21h32" />
    <path d="M4 12h32M4 30h32" stroke="var(--coin)" strokeWidth="5" />
    <path d="M26 36h34v24H26z" fill="var(--coin)" />
    <circle cx="37" cy="48" r="7" fill="var(--white)" />
    <path d="M49 43h6M49 49h6M49 55h6M52 36l8-14" />
  </Art>
);

export const OpenWindow = () => (
  <Art>
    <path d="M16 8h32v44H16z" fill="#D6EB28" />
    <path d="M16 8L4 14v44l12-6zM48 8l12 6v44l-12-6z" fill="var(--water)" />
    <path d="M22 24q8-6 16 0M26 36q8-6 16 0" />
  </Art>
);

export const GoOutside = () => (
  <Art>
    <path d="M4 4h30v56H4z" fill="var(--brick)" />
    <path d="M10 8h24v52H10z" fill="#D6EB28" />
    <MiniKomo x={42} y={34} />
    <Arrow d="M36 54h14" head="M48 47l12 7-12 7z" color="var(--coin)" />
  </Art>
);
