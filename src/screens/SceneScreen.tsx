import { useState } from 'react';
import { Button } from '../components/Button';
import { ChoiceCard } from '../components/ChoiceCard';
import { Komo } from '../components/Komo';
import { Modal } from '../components/Modal';
import { SceneStage } from '../components/SceneStage';
import type { LevelRun } from '../game/reducer';
import { shuffle } from '../game/shuffle';
import type { Choice, Level } from '../game/types';
import { Icon } from '../icons';
import { BackIcon } from '../icons/ui';
import { playSound } from '../lib/sound';
import './SceneScreen.css';

interface SceneScreenProps {
  level: Level;
  run: LevelRun;
  onPick: (choiceId: string) => void;
  onCloseReaction: () => void;
  onExit: () => void;
}

export function SceneScreen({ level, run, onPick, onCloseReaction, onExit }: SceneScreenProps) {
  const scene = level.scenes[run.sceneIndex];
  const [choices] = useState(() => shuffle(scene.choices));
  const picked = scene.choices.find((choice) => choice.id === run.pickedId);

  function pick(choice: Choice) {
    playSound(choice.correct ? 'correct' : 'wrong');
    onPick(choice.id);
  }

  return (
    <main className="screen scene">
      <div className="scene__column">
        <SceneStage scene={scene}>
          <div className="scene__bar">
            <Button variant="icon" label="Kembali ke peta" onClick={onExit}>
              <BackIcon />
            </Button>
            <p className="scene__dots" role="img" aria-label={`Kejadian ${run.sceneIndex + 1} dari ${level.scenes.length}`}>
              {level.scenes.map((item, index) => (
                <span key={item.id} className={index <= run.sceneIndex ? 'scene__dot--on' : undefined} />
              ))}
            </p>
          </div>
        </SceneStage>

        <h1 className="scene__prompt">{scene.prompt}</h1>

        <div className="scene__choices">
          {choices.map((choice) => (
            <ChoiceCard
              key={choice.id}
              choice={choice}
              tried={run.wrongIds.includes(choice.id)}
              onPick={() => pick(choice)}
            />
          ))}
        </div>
      </div>

      {picked && <Reaction choice={picked} onClose={onCloseReaction} />}
    </main>
  );
}

function Reaction({ choice, onClose }: { choice: Choice; onClose: () => void }) {
  return (
    <Modal titleId="reaction-title">
      <div className={`reaction reaction--${choice.correct ? 'correct' : 'wrong'}`}>
        <div className="reaction__show">
          <div className="reaction__komo">
            <Komo mood={choice.correct ? 'happy' : 'oops'} />
          </div>
          <div className="reaction__action">
            <Icon name={choice.icon} />
            <span>{choice.label}</span>
          </div>
        </div>
        <h2 className="reaction__title" id="reaction-title">
          <span aria-hidden="true">{choice.correct ? '✓' : '✕'}</span>
          {choice.correct ? 'Benar!' : 'Ups, bukan itu'}
        </h2>
        <p className="reaction__feedback">{choice.feedback}</p>
        <Button onClick={onClose}>{choice.correct ? 'LANJUT' : 'COBA LAGI'}</Button>
      </div>
    </Modal>
  );
}
