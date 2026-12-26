import { useEffect, useReducer } from 'react';
import { gameReducer } from './game/reducer';
import { setSoundEnabled } from './lib/sound';
import { loadProgress, saveProgress } from './lib/storage';
import { Home } from './screens/Home';
import { IslandMap } from './screens/IslandMap';

export function App() {
  const [{ screen, progress }, dispatch] = useReducer(gameReducer, null, () => ({
    screen: 'home' as const,
    progress: loadProgress(),
  }));

  useEffect(() => {
    setSoundEnabled(progress.soundOn);
    saveProgress(progress);
  }, [progress]);

  switch (screen) {
    case 'home':
      return (
        <Home
          soundOn={progress.soundOn}
          onToggleSound={() => dispatch({ type: 'toggleSound' })}
          onPlay={() => dispatch({ type: 'goTo', screen: 'map' })}
        />
      );
    case 'map':
      return <IslandMap progress={progress} onBack={() => dispatch({ type: 'goTo', screen: 'home' })} />;
  }
}
