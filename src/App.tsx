import { useCallback, useState } from 'react';
import { RoyalBackdrop } from './components/RoyalBackdrop';
import { IntroSequence } from './components/IntroSequence';
import { AntiqueScroll } from './components/AntiqueScroll';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#e7ddd0]">
      <RoyalBackdrop />
      {!introFinished && <IntroSequence onComplete={handleIntroComplete} />}
      <AntiqueScroll visible={introFinished} />
    </div>
  );
}
