import React, { useState } from 'react';
import { ChapterId } from '../../utils/chapters';
import { useDrawingCanvas } from '../../hooks/useDrawingCanvas';
import { Greenboard } from './Greenboard';
import { ChalkCursor } from './ChalkCursor';
import { ChalkCanvas } from './ChalkCanvas';
import { ChalkTray } from './ChalkTray';
import { BoardTransition } from './BoardTransition';
import { WallPropsLayer } from './WallProps';
import {
  AnalogClockModal,
  ClassroomShelfModal,
  OpenBookModal,
} from './ClassroomPropsModals';
import { ChapterNavigation } from '../navigation/ChapterNavigation';
import { MobileNavigation } from '../navigation/MobileNavigation';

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

  const [bookOpen, setBookOpen] = useState(false);
  const [shelfOpen, setShelfOpen] = useState(false);
  const [clockOpen, setClockOpen] = useState(false);

  return (
    <div className="relative flex min-h-dvh flex-col justify-between px-2 py-1.5 sm:px-5 sm:py-2 md:h-dvh md:overflow-hidden md:px-28 xl:px-36">
      <ChalkCursor
        activeColor={activeColor}
        isEraser={isEraser}
        isDrawMode={isDrawMode}
      />

      {/* Physical Illustrated Classroom Wall Props behind/around the chalkboard */}
      <WallPropsLayer
        onOpenClock={() => setClockOpen(true)}
        onOpenBooks={() => setBookOpen(true)}
        onOpenShelf={() => setShelfOpen(true)}
      />

      {/* Compact Classroom Header */}
      <header className="relative z-10 mx-auto mb-1.5 flex w-full max-w-[1220px] shrink-0 items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <img
            src="/favicon.svg"
            alt=""
            aria-hidden="true"
            className="h-8 w-8 rounded-lg shadow-[2px_2px_0_#3A2213]"
          />
          <div className="flex items-baseline gap-2">
            <span className="font-chalk text-2xl leading-none font-bold text-[#F5F0DF] sm:text-3xl">
              The Developer&apos;s{' '}
              <span className="text-[#EFD17C]">Classroom</span>.
            </span>
            <span className="font-mono-code hidden text-[10px] tracking-[0.2em] text-[#A9C7B1] uppercase lg:inline">
              / Room 101
            </span>
          </div>
        </div>

        <span className="font-note hidden text-sm text-[#EFD17C]/85 lg:inline">
          Psst: click the clock, books, or shelf on the wall!
        </span>
      </header>

      {/* Main Viewport-Locked Greenboard + Wooden Frame + Tray */}
      <main id="main-content" className="relative z-10 flex min-h-0 flex-1 flex-col">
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
      <footer className="relative z-10 mx-auto mt-1.5 flex w-full max-w-[1220px] shrink-0 items-center justify-between gap-2 px-1 font-mono-code text-[10px] tracking-wider text-[#A9C7B1]/75">
        <span>© 2026 ROHIT CHINTALAPUDI</span>
        <span className="hidden sm:inline">
          // 2B || !2B — EVERY LINE OF CODE IS A LESSON IN CREATION
        </span>
      </footer>

      <OpenBookModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <ClassroomShelfModal isOpen={shelfOpen} onClose={() => setShelfOpen(false)} />
      <AnalogClockModal isOpen={clockOpen} onClose={() => setClockOpen(false)} />
    </div>
  );
};
