import React, { useEffect, useState } from 'react';
import { ChapterId } from '../../utils/chapters';
import { useDrawingCanvas } from '../../hooks/useDrawingCanvas';
import { Greenboard } from './Greenboard';
import { ChalkCursor } from './ChalkCursor';
import { ChalkCanvas } from './ChalkCanvas';
import { ChalkTray } from './ChalkTray';
import { BoardTransition } from './BoardTransition';
import { WallPropsLayer } from './WallProps';
import {
  FocusedClockStage,
  FocusedShelfStage,
} from './ClassroomPropsModals';
import { ChapterNavigation } from '../navigation/ChapterNavigation';
import { MobileNavigation } from '../navigation/MobileNavigation';

type FocusedProp = 'clock' | 'shelf' | null;

interface ClassroomShellProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onChalkStroke: () => void;
  children: React.ReactNode;
}

export const ClassroomShell: React.FC<ClassroomShellProps> = ({
  activeChapter,
  onSelectChapter,
  soundEnabled,
  onToggleSound,
  onChalkStroke,
  children,
}) => {
  const {
    canvasRef,
    isDrawMode,
    activeColor,
    isEraser,
    canUndo,
    toggleDrawMode,
    selectColor,
    activateEraser,
    pushHistory,
    undo,
    clearBoard,
  } = useDrawingCanvas();

  const [focusedProp, setFocusedProp] = useState<FocusedProp>(null);

  useEffect(() => {
    if (!focusedProp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusedProp(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedProp]);

  const isZoomedOut = focusedProp !== null;

  return (
    <div className="relative flex min-h-dvh flex-col justify-center px-2 py-2.5 sm:px-5 sm:py-3 md:h-dvh md:overflow-hidden md:px-28 md:py-3.5 xl:px-36 lg:py-4">
      <ChalkCursor
        activeColor={activeColor}
        isEraser={isEraser}
        isDrawMode={isDrawMode}
      />

      {/* Physical Illustrated Classroom Wall Props behind/around the chalkboard */}
      <WallPropsLayer
        onOpenClock={() => setFocusedProp('clock')}
        onOpenShelf={() => setFocusedProp('shelf')}
      />

      {/* Main Viewport-Locked Greenboard (centered with balanced top/bottom padding) */}
      <main
        id="main-content"
        className={`relative z-10 flex min-h-0 w-full flex-1 flex-col transition-all duration-500 md:max-h-[800px] ${
          isZoomedOut
            ? 'pointer-events-none scale-[0.86] opacity-20 blur-[3px]'
            : 'scale-100 opacity-100'
        }`}
      >
        <Greenboard>
          <ChapterNavigation
            activeChapter={activeChapter}
            onSelectChapter={onSelectChapter}
          />
          <MobileNavigation
            activeChapter={activeChapter}
            onSelectChapter={onSelectChapter}
          />

          <div className="relative flex min-h-0 flex-1 flex-col justify-between px-4 py-2 sm:px-7 sm:py-2.5 lg:px-9">
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              {children}
            </div>
          </div>

          <BoardTransition isTransitioning={false} />

          <ChalkCanvas
            canvasRef={canvasRef}
            isDrawMode={isDrawMode}
            activeColor={activeColor}
            isEraser={isEraser}
            onStrokeStart={pushHistory}
            onStrokeMove={onChalkStroke}
          />
        </Greenboard>

        <ChalkTray
          isDrawMode={isDrawMode}
          activeColor={activeColor}
          isEraser={isEraser}
          canUndo={canUndo}
          soundEnabled={soundEnabled}
          onToggleDrawMode={toggleDrawMode}
          onSelectColor={selectColor}
          onActivateEraser={activateEraser}
          onUndo={undo}
          onClear={clearBoard}
          onToggleSound={onToggleSound}
        />
      </main>

      {/* Compact Classroom Footer */}
      <footer
        className={`relative z-10 mx-auto mt-2.5 flex w-full max-w-[1220px] shrink-0 items-center justify-between gap-2 px-1 font-mono-code text-[10px] tracking-wider text-[#A9C7B1]/75 transition-all duration-500 ${
          isZoomedOut ? 'opacity-20' : ''
        }`}
      >
        <span>© 2026 ROHIT CHINTALAPUDI</span>
        <span className="hidden sm:inline">
          // 2B || !2B — EVERY LINE OF CODE IS A LESSON IN CREATION
        </span>
      </footer>

      {focusedProp === 'clock' && (
        <FocusedClockStage onClose={() => setFocusedProp(null)} />
      )}
      {focusedProp === 'shelf' && (
        <FocusedShelfStage onClose={() => setFocusedProp(null)} />
      )}
    </div>
  );
};
