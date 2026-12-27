import type { CSSProperties, ReactNode } from 'react';
import type { Scene } from '../game/types';
import { Backdrop } from '../icons/backdrops';
import { Komo } from './Komo';
import './SceneStage.css';

/** Adegan kartun: latar, Komo, lalu efek bencana di depannya. */
export function SceneStage({ scene, children }: { scene: Scene; children?: ReactNode }) {
  return (
    <div className={`stage stage--${scene.effect}`}>
      <div className="stage__world">
        <Backdrop sceneId={scene.id} />
        <div className="stage__komo">
          <Komo mood="panic" />
        </div>
      </div>
      <Effect effect={scene.effect} />
      {children}
    </div>
  );
}

const particleCounts: Record<Scene['effect'], number> = { shake: 9, water: 2, ash: 26, smoke: 7, gas: 6 };

/** Posisi disebar dengan rumus tetap supaya tidak berubah saat layar digambar ulang. */
function Effect({ effect }: { effect: Scene['effect'] }) {
  return (
    <div className={`effect effect--${effect}`} aria-hidden="true">
      {Array.from({ length: particleCounts[effect] }, (_, index) => (
        <span
          key={index}
          style={
            {
              '--x': `${(index * 37 + 7) % 100}%`,
              '--y': `${(index * 53 + 11) % 90}%`,
              '--delay': `${-((index * 0.73) % 4)}s`,
              '--size': 1 + (index % 3) * 0.35,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
