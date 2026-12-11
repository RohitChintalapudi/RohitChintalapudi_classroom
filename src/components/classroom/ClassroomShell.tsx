import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ChapterId } from '../../utils/chapters';
import { useDrawingCanvas } from '../../hooks/useDrawingCanvas';
import { useChalkSound } from '../../hooks/useChalkSound';
import { Greenboard } from './Greenboard';
import { ChalkCursor } from './ChalkCursor';
import { ChalkCanvas } from './ChalkCanvas';
import { ChalkTray } from './ChalkTray';
import { BoardTransition } from './BoardTransition';
import { ClassroomClock } from './ClassroomClock';
import { EngineeringNotebookModal } from './EngineeringNotebookModal';
import { ChapterNavigation } from '../navigation/ChapterNavigation';
import { MobileNavigation } from '../navigation/MobileNavigation';

interface ClassroomShellProps {
  activeChapter: ChapterId;
  isTransitioning: boolean;
  onSelectChapter: (id: ChapterId) => void;
  children: React.ReactNode;
}

export const ClassroomShell: React.FC<ClassroomShellProps> = ({
  activeChapter,
  isTransitioning,
  onSelectChapter,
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

  const { soundEnabled, toggleSound, playChalkStroke } = useChalkSound();
  const [notebookOpen, setNotebookOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col justify-between px-2 py-1.5 sm:px-5 sm:py-2 md:h-dvh md:overflow-hidden">
      <ChalkCursor
        activeColor={activeColor}
        isEraser={isEraser}
        isDrawMode={isDrawMode}
      />

      {/* Compact Cartoon Classroom Wall Header */}
      <header className="mx-auto mb-1.5 flex w-full max-w-[1400px] shrink-0 items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#3A2213] bg-[#193F32] font-chalk text-xl font-bold text-[#EFD17C] shadow-[2px_2px_0_#3A2213]"
          >
            R
          </span>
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

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setNotebookOpen(true)}
            className="cartoon-btn inline-flex items-center gap-1.5 bg-[#F4E9D5] px-3 py-1 font-mono-code text-[11px] font-bold text-[#193F32]"
            title="Open Engineering Principles Notebook"
          >
            <BookOpen size={13} />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <ClassroomClock />
        </div>
      </header>

      {/* Main Viewport-Locked Greenboard + Wooden Frame + Tray */}
      <main id="main-content" className="flex min-h-0 flex-1 flex-col">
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

          <BoardTransition isTransitioning={isTransitioning} />

          <ChalkCanvas
            canvasRef={canvasRef}
            isDrawMode={isDrawMode}
            activeColor={activeColor}
            isEraser={isEraser}
            onStrokeStart={pushHistory}
            onStrokeMove={playChalkStroke}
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
          onToggleSound={toggleSound}
        />
      </main>

      {/* Compact Classroom Footer */}
      <footer className="mx-auto mt-1.5 flex w-full max-w-[1400px] shrink-0 items-center justify-between gap-2 px-1 font-mono-code text-[10px] tracking-wider text-[#A9C7B1]/75">
        <span>© 2026 ROHIT CHINTALAPUDI</span>
        <span className="hidden sm:inline">
          // 2B || !2B — EVERY LINE OF CODE IS A LESSON IN CREATION
        </span>
      </footer>

      <EngineeringNotebookModal
        isOpen={notebookOpen}
        onClose={() => setNotebookOpen(false)}
      />
    </div>
  );
};
