import React, { useCallback, useEffect, useState } from 'react';
import { ChapterId, parseChapterFromHash } from './utils/chapters';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useChalkSound } from './hooks/useChalkSound';
import { OpeningIntro } from './components/classroom/OpeningIntro';
import { ClassroomShell } from './components/classroom/ClassroomShell';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';

const INTRO_SESSION_KEY = 'classroom_intro_seen';

export const App: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [activeChapter, setActiveChapter] = useState<ChapterId>(() =>
    parseChapterFromHash(window.location.hash)
  );
  const {
    soundEnabled,
    toggleSound,
    playChalkStroke,
    playChalkWriteSequence,
  } = useChalkSound();

  // Playful hidden developer console Easter egg
  useEffect(() => {
    console.log(
      '%cHello, curious developer! 👋\n%cWelcome to The Developer\'s Classroom by Rohit Chintalapudi.\nEvery line of code is a lesson in creation.',
      'color: #EFD17C; font-size: 16px; font-weight: bold;',
      'color: #A9C7B1; font-size: 12px;'
    );
  }, []);

  // Sync with browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActiveChapter(parseChapterFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectChapter = useCallback(
    (next: ChapterId) => {
      if (next === activeChapter) return;
      window.location.hash = next;
      playChalkWriteSequence();
      setActiveChapter(next);
    },
    [activeChapter, playChalkWriteSequence]
  );

  const renderChapter = () => {
    switch (activeChapter) {
      case 'home':
        return <Home onNavigate={handleSelectChapter} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'experience':
        return <Experience />;
      case 'achievements':
        return <Achievements />;
      case 'contact':
        return <Contact />;
    }
  };

  return (
    <>
      {showIntro && <OpeningIntro onComplete={handleIntroComplete} />}
      <ClassroomShell
        activeChapter={activeChapter}
        onSelectChapter={handleSelectChapter}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onChalkStroke={playChalkStroke}
      >
        <div key={activeChapter}>{renderChapter()}</div>
      </ClassroomShell>
    </>
  );
};

export default App;
