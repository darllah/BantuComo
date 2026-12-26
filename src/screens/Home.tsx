import { Button } from '../components/Button';
import { Cloud } from '../components/Cloud';
import { Komo } from '../components/Komo';
import { Logo } from '../components/Logo';
import { SeaWaves } from '../components/SeaWaves';
import { DistantIsland, EvacuationSign, PalmTree } from '../icons/homeArt';
import { SoundIcon } from '../icons/ui';
import './Home.css';

interface HomeProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onPlay: () => void;
}

export function Home({ soundOn, onToggleSound, onPlay }: HomeProps) {
  return (
    <main className="screen home">
      <Scenery />

      <div className="home__column">
        <div className="home__sound">
          <Button variant="icon" label={soundOn ? 'Matikan suara' : 'Nyalakan suara'} onClick={onToggleSound}>
            <SoundIcon on={soundOn} />
          </Button>
        </div>
        <Logo />
        <div className="home__stage">
          <p className="home__bubble">Bantu aku siaga bencana, yuk!</p>
          <div className="home__komo">
            <Komo waving />
          </div>
        </div>
        <div className="home__action">
          <Button onClick={onPlay}>MAIN</Button>
        </div>
      </div>
    </main>
  );
}

function Scenery() {
  return (
    <div className="home__scenery" aria-hidden="true">
      <div className="home__sun" />
      <Cloud className="home__cloud home__cloud--1" />
      <Cloud className="home__cloud home__cloud--2" />
      <Cloud className="home__cloud home__cloud--3" />
      <div className="home__island">
        <DistantIsland />
      </div>
      <div className="home__sea">
        <SeaWaves />
      </div>
      <PalmTree />
      <EvacuationSign />
      <Ground />
    </div>
  );
}

function Ground() {
  return (
    <svg className="home__ground">
      <defs>
        <pattern id="ground-grass" width="96" height="60" patternUnits="userSpaceOnUse">
          <path d="M-6 3h108v27q-8 20-22 6-8 18-24 4-10 16-24 0-12 14-22-2-8 6-16-8z" fill="var(--btn)" stroke="var(--ink)" strokeWidth="6" />
          <path d="M0 11h96" stroke="var(--btn-light)" strokeWidth="6" />
        </pattern>
        <pattern id="ground-brick" y="20" width="96" height="88" patternUnits="userSpaceOnUse">
          <path d="M0 0h96v88H0z" fill="var(--ink)" />
          <g fill="var(--brick)">
            <rect x="3" y="3" width="90" height="38" rx="5" />
            <rect x="-45" y="47" width="90" height="38" rx="5" />
            <rect x="51" y="47" width="90" height="38" rx="5" />
          </g>
          <path d="M8 33h80M0 77h40M56 77h40" stroke="var(--brick-dark)" strokeWidth="8" />
          <path d="M12 10h22M62 54h20" stroke="#F0BE86" strokeWidth="5" strokeLinecap="round" />
        </pattern>
        <pattern id="ground-deep" y="108" width="320" height="220" patternUnits="userSpaceOnUse">
          <path d="M0 0h320v220H0z" fill="var(--navy)" />
          <g fill="#1D20A6">
            <path d="M24 46l22-14 24 8 4 22-20 12-26-6zM232 30l26-6 18 16-10 20-28-2zM130 132l28-12 22 12-4 22-32 6zM280 128l22-6 14 16-12 18-22-8zM34 150l18-8 16 12-8 18-22-2z" />
          </g>
        </pattern>
      </defs>
      <rect y="108" width="100%" height="100%" fill="url(#ground-deep)" />
      <rect y="20" width="100%" height="88" fill="url(#ground-brick)" />
      <path d="M0 108h4000" stroke="var(--ink)" strokeWidth="6" />
      <rect width="100%" height="60" fill="url(#ground-grass)" />
    </svg>
  );
}
