import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { PinnedNote } from '../ui/PinnedNote';

interface EngineeringNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EngineeringNotebookModal: React.FC<EngineeringNotebookModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A22]/80 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <PinnedNote tilt="none">
          <div className="flex items-start justify-between gap-3 border-b border-[#795137]/25 pb-3">
            <div>
              <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#795137] uppercase">
                <BookOpen size={13} />
                Classroom Desk Notebook
              </span>
              <h3
                id="notebook-title"
                className="font-chalk mt-1 text-3xl font-bold text-[#193F32]"
              >
                Engineering Principles
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notebook"
              className="rounded p-1 text-[#5C3C27] hover:bg-[#795137]/15"
            >
              <X size={18} />
            </button>
          </div>

          <ul className="mt-4 space-y-3">
            {PORTFOLIO_DATA.engineeringPrinciples.map((principle) => (
              <li
                key={principle}
                className="font-note text-lg leading-snug text-[#193F32]"
              >
                {principle}
              </li>
            ))}
          </ul>
        </PinnedNote>
      </div>
    </div>
  );
};
