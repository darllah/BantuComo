import { useEffect, useReducer } from 'react';
import { levels } from './data/levels';
import { gameReducer, getLevel } from './game/reducer';
import type { GameState } from './game/reducer';
import { calcStars, successScore, totalStars } from './game/stars';
import { setSoundEnabled } from './lib/sound';
import { loadProgress, saveProgress } from './lib/storage';
import { BagGame } from './screens/BagGame';
import { Certificate } from './screens/Certificate';
import { Home } from './screens/Home';
import { IslandMap } from './screens/IslandMap';
import { SceneScreen } from './screens/SceneScreen';
import { ScoreBoard } from './screens/ScoreBoard';
import { StickerBook } from './screens/StickerBook';
import { StickerReward } from './screens/StickerReward';

function createState(): GameState {
  return { screen: 'home', progress: loadProgress() };
}

export function App() {
  const [{ screen, progress, run }, dispatch] = useReducer(gameReducer, null, createState);

  useEffect(() => {
    setSoundEnabled(progress.soundOn);
    saveProgress(progress);
  }, [progress]);

  const goToMap = () => dispatch({ type: 'goTo', screen: 'map' });

  switch (screen) {
    case 'home':
      return (
        <Home soundOn={progress.soundOn} onToggleSound={() => dispatch({ type: 'toggleSound' })} onPlay={goToMap} />
      );
    case 'map':
      return (
        <IslandMap
          progress={progress}
          onBack={() => dispatch({ type: 'goTo', screen: 'home' })}
          onOpenBook={() => dispatch({ type: 'goTo', screen: 'book' })}
          onOpenScore={() => dispatch({ type: 'goTo', screen: 'score' })}
          onSelectLevel={(levelId) => dispatch({ type: 'startLevel', levelId })}
        />
      );
    case 'book':
      return <StickerBook progress={progress} onBack={goToMap} />;
    case 'score':
      return <ScoreBoard progress={progress} onBack={goToMap} />;
    case 'certificate':
      return <Certificate totalStars={totalStars(progress.stars)} onPlayAgain={goToMap} />;
  }

  // Layar di bawah ini hanya ada saat sebuah level sedang dimainkan.
  if (!run) return null;
  const level = getLevel(run.levelId);

  switch (screen) {
    case 'scene':
      return (
        <SceneScreen
          // Kejadian baru = komponen baru, jadi urutan kartu diacak ulang.
          key={`${run.levelId}-${run.sceneIndex}`}
          level={level}
          run={run}
          onPick={(choiceId) => dispatch({ type: 'pick', choiceId })}
          onCloseReaction={() => dispatch({ type: 'closeReaction' })}
          onExit={goToMap}
        />
      );
    case 'bag':
      return <BagGame level={level} onFinish={() => dispatch({ type: 'finishBag' })} onExit={goToMap} />;
    case 'sticker': {
      const isLastLevel = level.id === levels.length;
      return (
        <StickerReward
          level={level}
          stars={calcStars(run.firstTryCount)}
          score={successScore(totalStars(progress.stars), levels.length * 3)}
          actionLabel={isLastLevel ? 'SERTIFIKAT' : 'KEMBALI KE PETA'}
          onDone={() => dispatch({ type: 'goTo', screen: isLastLevel ? 'certificate' : 'map' })}
        />
      );
    }
  }
}
