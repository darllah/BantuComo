import { Art } from './base';

export const Water = () => (
  <Art>
    <path d="M26 4h12v8H26z" fill="var(--coin)" />
    <path d="M24 12h16q8 6 8 14v30q0 4-4 4H20q-4 0-4-4V26q0-8 8-14z" fill="var(--water)" />
    <path d="M16 32h32v14H16z" fill="var(--white)" />
    <path d="M22 22v4" stroke="var(--white)" strokeWidth="4" />
  </Art>
);

export const Torch = () => (
  <Art>
    <path d="M34 4l26 26M46 4l14 14M30 12l22 22" stroke="var(--coin)" />
    <path d="M22 16l26 26-10 6-22-22z" fill="#B9C3E6" />
    <path d="M16 26l22 22-24 14L2 50z" fill="var(--tongue)" />
    <path d="M16 46l4 4" strokeWidth="5" />
  </Art>
);

export const FirstAid = () => (
  <Art>
    <path d="M22 16V8h20v8" />
    <path d="M6 16h52v42H6z" fill="var(--white)" />
    <path d="M26 24h12v8h8v12h-8v8H26v-8h-8V32h8z" fill="var(--btn)" />
  </Art>
);

export const Whistle = () => (
  <Art>
    <path d="M24 20h36v14H42a18 18 0 1 1-18-14z" fill="var(--coin)" />
    <circle cx="24" cy="39" r="7" fill="var(--navy)" />
    <path d="M36 10l-4-6M46 10V4M56 12l4-6" />
  </Art>
);

export const Raincoat = () => (
  <Art>
    <path d="M20 14q12-18 24 0l16 24-9 4-5-9 4 27H14l4-27-5 9-9-4z" fill="var(--coin)" />
    <circle cx="32" cy="15" r="7" fill="var(--navy)" />
    <path d="M32 24v36M24 46h2M38 46h2" />
  </Art>
);

export const Documents = () => (
  <Art>
    <path d="M10 8h44v52H10z" fill="var(--water)" fillOpacity="0.55" />
    <path d="M16 14h26l8 8v32H16z" fill="var(--white)" />
    <path d="M22 26h22M22 34h22M22 42h14" />
    <path d="M10 8h44" stroke="var(--tongue)" strokeWidth="5" />
  </Art>
);

export const Food = () => (
  <Art>
    <path d="M14 14h36v42q-18 8-36 0z" fill="#B9C3E6" />
    <ellipse cx="32" cy="14" rx="18" ry="7" fill="var(--white)" />
    <path d="M14 26q18 8 36 0v20q-18 8-36 0z" fill="var(--tongue)" />
    <circle cx="32" cy="39" r="6" fill="var(--coin)" />
  </Art>
);

export const Medicine = () => (
  <Art>
    <path d="M14 6h24v10H14z" fill="var(--white)" />
    <path d="M10 16h32v44H10z" fill="var(--brick)" />
    <path d="M10 28h32v20H10z" fill="var(--white)" />
    <path d="M26 33v10M21 38h10" stroke="var(--btn-dark)" strokeWidth="4" />
    <g transform="rotate(-35 50 46)">
      <rect x="44" y="34" width="13" height="26" rx="6.500" fill="var(--coin)" />
      <path d="M44 47h13" />
    </g>
  </Art>
);

export const Mask = () => (
  <Art>
    <path d="M14 22Q2 20 4 32t12 10M50 22q12-2 10 10t-12 10" />
    <path d="M14 20q18-14 36 0v22q-18 18-36 0z" fill="var(--white)" />
    <path d="M20 22q12-7 24 0M20 32h24M22 40h20" stroke="#8B889E" />
    <circle cx="32" cy="46" r="4" fill="var(--water)" />
  </Art>
);

export const Goggles = () => (
  <Art>
    <path d="M2 28h6M56 28h6" strokeWidth="6" />
    <path d="M8 20q24-8 48 0v18q-4 10-16 6l-8-7-8 7q-12 4-16-6z" fill="var(--coin)" />
    <path d="M13 24q9-3 16 0v10q-8 7-16 0zM35 24q7-3 16 0v10q-8 7-16 0z" fill="var(--water)" />
  </Art>
);

export const Radio = () => (
  <Art>
    <path d="M40 20L56 4" />
    <path d="M6 20h52v38H6z" fill="var(--tongue)" />
    <circle cx="22" cy="39" r="11" fill="var(--white)" />
    <path d="M17 36h10M16 40h12M18 44h8" />
    <path d="M40 28h12v8H40z" fill="var(--coin-light)" />
    <circle cx="43" cy="47" r="3" fill="var(--white)" />
    <circle cx="52" cy="47" r="3" fill="var(--white)" />
  </Art>
);

export const Towel = () => (
  <Art>
    <path d="M6 14h52" strokeWidth="6" />
    <path d="M14 14h36v44H14z" fill="var(--water)" />
    <path d="M14 42h36M14 50h36" stroke="var(--white)" strokeWidth="4" />
  </Art>
);

export const Clothes = () => (
  <Art>
    <path d="M20 8q12 10 24 0l16 12-8 12-6-4v30H18V28l-6 4-8-12z" fill="var(--btn)" />
    <path d="M18 42h28" stroke="var(--white)" strokeWidth="5" />
  </Art>
);

export const Bolster = () => (
  <Art>
    <path d="M10 46L42 12q12-6 16 6L24 54q-14 6-14-8z" fill="var(--tongue)" />
    <path d="M10 46l-6 10 8-1-1 7 8-9M54 12l8-8-1 9 3 1-6 6" fill="var(--coin)" />
    <path d="M20 36l14 14M36 20l13 14" />
  </Art>
);

export const GameConsole = () => (
  <Art>
    <path d="M14 18h36q14 2 12 26-4 12-14 0l-4-4H20l-4 4Q6 56 2 44 0 20 14 18z" fill="#B9C3E6" />
    <path d="M18 24v12M12 30h12" strokeWidth="4" />
    <circle cx="44" cy="26" r="3.500" fill="var(--tongue)" />
    <circle cx="51" cy="33" r="3.500" fill="var(--coin)" />
  </Art>
);

export const Iron = () => (
  <Art>
    <path d="M6 48q6-30 34-28h18v28z" fill="var(--water)" />
    <path d="M22 26q6-18 34-12v8" strokeWidth="5" />
    <path d="M4 48h56v8H4z" fill="#B9C3E6" />
    <circle cx="44" cy="36" r="5" fill="var(--coin)" />
  </Art>
);

export const FlowerPot = () => (
  <Art>
    <path d="M32 38V20M32 30q-12 2-12-8 10-2 12 8zM32 28q12 2 12-8-10-2-12 8z" fill="var(--btn)" />
    <circle cx="32" cy="14" r="10" fill="var(--tongue)" />
    <circle cx="32" cy="14" r="3.500" fill="var(--coin)" />
    <path d="M14 36h36v8H14zM18 44h28l-5 18H23z" fill="var(--brick)" />
  </Art>
);

export const Television = () => (
  <Art>
    <path d="M22 4l10 12L44 4" />
    <path d="M4 16h56v40H4z" fill="var(--brick)" />
    <path d="M10 22h34v28H10z" fill="var(--water)" />
    <circle cx="52" cy="28" r="3" fill="var(--coin)" />
    <circle cx="52" cy="40" r="3" fill="var(--coin)" />
    <path d="M14 56v6M50 56v6M15 30l8-4" />
  </Art>
);

export const RollerSkate = () => (
  <Art>
    <path d="M14 6h22v22q22 2 24 18v4H14z" fill="var(--tongue)" />
    <path d="M36 14l-10 4M36 22l-10 4" stroke="var(--white)" />
    <path d="M12 50h50" strokeWidth="5" />
    <circle cx="20" cy="56" r="6" fill="var(--coin)" />
    <circle cx="36" cy="56" r="6" fill="var(--coin)" />
    <circle cx="52" cy="56" r="6" fill="var(--coin)" />
  </Art>
);

export const Aquarium = () => (
  <Art>
    <path d="M4 12h56v46H4z" fill="var(--water)" />
    <path d="M4 20q14-6 28 0t28 0" stroke="var(--white)" />
    <path d="M18 38q10-12 22 0-12 12-22 0zM18 38l-8-7v14z" fill="var(--coin)" />
    <circle cx="33" cy="36" r="2" fill="var(--ink)" />
    <path d="M50 58V38M50 46l6-6" stroke="var(--btn-dark)" strokeWidth="4" />
    <path d="M4 58h56" strokeWidth="5" />
  </Art>
);

export const Guitar = () => (
  <Art>
    <path d="M34 30L54 10" strokeWidth="9" />
    <path d="M34 30L54 10" stroke="var(--brick-dark)" strokeWidth="4" />
    <path d="M48 6l6-4 8 8-4 6z" fill="var(--coin)" />
    <path d="M34 24q-8-6-12 4t-12 10q-10 10 2 20t22 2q4-10 12-12t6-12q-8-2-18-12z" fill="var(--brick)" />
    <circle cx="27" cy="39" r="6" fill="var(--navy)" />
    <path d="M15 47l7 7" strokeWidth="4" />
  </Art>
);

export const Kite = () => (
  <Art>
    <path d="M36 2l20 22-20 24-20-24z" fill="var(--tongue)" />
    <path d="M36 2v46M16 24h40" />
    <path d="M36 48q-14 2-8 10t-14 4" />
    <path d="M22 52l10 6M32 52l-10 6" stroke="var(--coin)" strokeWidth="4" />
  </Art>
);

export const IceCream = () => (
  <Art>
    <path d="M16 30h32L32 62z" fill="var(--coin)" />
    <path d="M22 34l18 16M42 34L24 50" stroke="var(--brick-dark)" />
    <path d="M14 30q-4-12 8-13 0-13 12-13t10 13q10 2 6 13z" fill="var(--tongue)" />
  </Art>
);

export const ToyCamera = () => (
  <Art>
    <path d="M14 16l4-8h14l4 8" fill="var(--coin)" />
    <path d="M4 16h56v40H4z" fill="var(--btn)" />
    <circle cx="32" cy="36" r="13" fill="var(--coin)" />
    <circle cx="32" cy="36" r="7" fill="var(--water)" />
    <circle cx="51" cy="24" r="3" fill="var(--tongue)" />
  </Art>
);

export const Sandal = () => (
  <Art>
    <path d="M20 6q16-8 24 8t4 30q-4 18-18 16T16 40Q8 12 20 6z" fill="var(--water)" />
    <path d="M17 32q8-16 18-18 4 12 12 16" strokeWidth="7" />
    <path d="M17 32q8-16 18-18 4 12 12 16" stroke="var(--tongue)" strokeWidth="3" />
  </Art>
);

export const Matches = () => (
  <Art>
    <path d="M26 40L44 16" strokeWidth="7" />
    <path d="M26 40L44 16" stroke="var(--coin-light)" strokeWidth="3" />
    <path d="M42 20c-6-6 2-10 2-18 10 6 12 18 2 20z" fill="var(--coin)" />
    <path d="M6 38h38v22H6z" fill="var(--tongue)" />
    <path d="M6 46h38v7H6z" fill="var(--brick-dark)" />
  </Art>
);

export const Firework = () => (
  <Art>
    <path d="M14 62l14-28" strokeWidth="4" />
    <path d="M22 22l20 9-9 18-20-9z" fill="var(--tongue)" />
    <path d="M22 22l15-8 5 17z" fill="var(--coin)" />
    <path d="M44 14l6-8M48 22l12-4M36 8V2M50 34l10 4" stroke="var(--coin)" strokeWidth="4" />
  </Art>
);

export const Balloon = () => (
  <Art>
    <path d="M32 46q-8 6 0 10t-2 8" />
    <ellipse cx="32" cy="24" rx="19" ry="22" fill="var(--tongue)" />
    <path d="M28 46h8l-4-4z" fill="var(--tongue)" />
    <path d="M22 16q3-8 10-8" stroke="var(--white)" strokeWidth="4" />
  </Art>
);

export const Teddy = () => (
  <Art>
    <circle cx="17" cy="13" r="8" fill="var(--brick)" />
    <circle cx="47" cy="13" r="8" fill="var(--brick)" />
    <ellipse cx="32" cy="48" rx="18" ry="14" fill="var(--brick)" />
    <circle cx="13" cy="44" r="7" fill="var(--brick)" />
    <circle cx="51" cy="44" r="7" fill="var(--brick)" />
    <circle cx="32" cy="24" r="17" fill="var(--brick)" />
    <ellipse cx="32" cy="31" rx="8" ry="6" fill="var(--coin-light)" />
    <path d="M25 21v2M39 21v2M30 30h4" strokeWidth="4" />
  </Art>
);

export const Perfume = () => (
  <Art>
    <path d="M24 16h16v10H24z" fill="var(--coin)" />
    <path d="M28 16V8h12" />
    <path d="M16 26h32q8 16 0 32H16q-8-16 0-32z" fill="var(--tongue)" />
    <path d="M22 34v12" stroke="var(--white)" strokeWidth="4" />
    <path d="M46 8l6-4M48 12h8M46 16l6 4" />
  </Art>
);

export const WaterGun = () => (
  <Art>
    <path d="M18 14h18v10H18z" fill="var(--water)" />
    <path d="M6 24h44v14H28l-4 20H10l4-20H6z" fill="var(--btn)" />
    <path d="M50 26h8v8h-8z" fill="var(--coin)" />
    <path d="M28 38q2 10-4 10M60 40l2 4M58 48v4" />
  </Art>
);

export const Racket = () => (
  <Art>
    <ellipse cx="40" cy="24" rx="17" ry="21" transform="rotate(45 40 24)" fill="var(--white)" />
    <path d="M30 14l22 22M38 10l16 16M28 24l14 14M28 34l24-24M28 24l14-14M38 36l16-16" strokeWidth="1.400" />
    <path d="M26 38L8 58" strokeWidth="9" />
    <path d="M22 42L8 58" stroke="var(--tongue)" strokeWidth="4" />
  </Art>
);

export const PhotoFrame = () => (
  <Art>
    <path d="M6 10h52v44H6z" fill="var(--coin)" />
    <path d="M14 18h36v28H14z" fill="var(--water)" />
    <path d="M14 46l12-16 8 10 6-6 10 12z" fill="var(--btn)" />
    <circle cx="41" cy="26" r="4" fill="var(--coin-light)" />
  </Art>
);
