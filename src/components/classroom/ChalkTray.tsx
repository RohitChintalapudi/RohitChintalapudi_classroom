import React, { useState } from 'react';
import {
  Eraser,
  Pencil,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHALK_COLORS } from '../../hooks/useDrawingCanvas';

interface ChalkTrayProps {
  isDrawMode: boolean;
  activeColor: string;
  isEraser: boolean;
  canUndo: boolean;
  soundEnabled: boolean;
  onToggleDrawMode: () => void;
  onSelectColor: (hex: string) => void;
  onActivateEraser: () => void;
  onUndo: () => void;
  onClear: () => void;
  onToggleSound: () => void;
}

export const ChalkTray: React.FC<ChalkTrayProps> = ({
  isDrawMode,
  activeColor,
  isEraser,
  canUndo,
  soundEnabled,
  onToggleDrawMode,
  onSelectColor,
  onActivateEraser,
  onUndo,
  onClear,
  onToggleSound,
}) => {
  const [secretNote, setSecretNote] = useState<string | null>(null);

  const handleChalkDoubleClick = (name: string) => {
    setSecretNote(`"${name}" — Great code starts with a rough sketch!`);
    window.setTimeout(() => setSecretNote(null), 3200);
  };

  return (
    <div className="cartoon-tray mx-auto w-full max-w-[1400px] shrink-0 px-3 py-2 sm:px-5 sm:py-2.5">
      {secretNote && (
        <div
          role="status"
          className="font-note animate-chalk-in mb-1.5 rounded-md border-2 border-[#EFD17C] bg-[#193F32] px-3 py-1 text-center text-sm text-[#EFD17C] shadow"
        >
          {secretNote}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Left: Draw Mode Cartoon Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleDrawMode}
            aria-pressed={isDrawMode}
            title={isDrawMode ? 'Return to Explore mode' : 'Leave your mark on the board'}
            className={`cartoon-btn inline-flex items-center gap-1.5 px-3 py-1 font-mono-code text-[11px] font-bold tracking-wider ${
              isDrawMode
                ? 'bg-[#193F32] text-[#EFD17C]'
                : 'bg-[#F4E9D5] text-[#193F32] hover:bg-[#FFF8E8]'
            }`}
          >
            <Pencil size={13} />
            <span>{isDrawMode ? 'DRAW: ON' : 'DRAW MODE'}</span>
          </button>

          <span className="font-note hidden text-base font-bold text-[#2D1A0E] lg:inline">
            {isDrawMode ? 'Leave your mark!' : 'Pick your chalk →'}
          </span>
        </div>

        {/* Center: Chunky Cartoon Chalk Sticks & Felt Duster */}
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          role="group"
          aria-label="Chalk colors and board tools"
        >
          {CHALK_COLORS.map((chalk) => {
            const selected = isDrawMode && !isEraser && activeColor === chalk.hex;
            return (
              <button
                key={chalk.id}
                type="button"
                onClick={() => onSelectColor(chalk.hex)}
                onDoubleClick={() => handleChalkDoubleClick(chalk.name)}
                aria-label={`Select ${chalk.name} (double-click for a note)`}
                aria-pressed={selected}
                title={`${chalk.name} — Pick your chalk`}
                className={`relative h-4 w-9 rounded-[4px] border-2 border-[#3A2213] transition-transform duration-150 sm:w-11 ${
                  selected
                    ? '-translate-y-1.5 ring-2 ring-[#EFD17C] ring-offset-1 ring-offset-[#A5794F]'
                    : 'hover:-translate-y-0.5'
                }`}
                style={{
                  backgroundColor: chalk.hex,
                  boxShadow: '2px 3px 0 #3A2213',
                  transform: selected ? 'translateY(-4px) rotate(-3deg)' : 'rotate(-4deg)',
                }}
              />
            );
          })}

          <div className="mx-0.5 h-5 w-0.5 bg-[#3A2213]/40" aria-hidden="true" />

          {/* Chunky Cartoon Wooden Duster */}
          <button
            type="button"
            onClick={onActivateEraser}
            aria-label="Wooden duster eraser"
            aria-pressed={isDrawMode && isEraser}
            title="Erase your mistakes"
            className={`cartoon-btn inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold ${
              isDrawMode && isEraser
                ? 'bg-[#193F32] text-[#EFD17C]'
                : 'bg-[#795137] text-[#F5F0DF] hover:bg-[#66432C]'
            }`}
          >
            <Eraser size={13} />
            <span className="hidden sm:inline">Duster</span>
          </button>

          {/* Undo */}
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo last chalk stroke"
            title="Undo stroke"
            className="cartoon-btn inline-flex items-center gap-1 bg-[#F4E9D5] px-2.5 py-1 text-xs font-bold text-[#193F32] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={13} />
            <span className="hidden md:inline">Undo</span>
          </button>

          {/* Clean the board */}
          <button
            type="button"
            onClick={onClear}
            aria-label="Clean the board (clear all drawings)"
            title="Start fresh — Clean the board"
            className="cartoon-btn inline-flex items-center gap-1 bg-[#F4E9D5] px-2.5 py-1 text-xs font-bold text-[#193F32]"
          >
            <Trash2 size={13} />
            <span className="hidden md:inline">Clean</span>
          </button>
        </div>

        {/* Right: Sound toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute chalk sound' : 'Enable chalk sound'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Chalk sound: ON' : 'Chalk sound: OFF'}
          className="cartoon-btn inline-flex items-center gap-1.5 bg-[#F4E9D5] px-2.5 py-1 font-mono-code text-[11px] font-bold text-[#193F32]"
        >
          {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>
    </div>
  );
};
