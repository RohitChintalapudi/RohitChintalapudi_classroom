import React from 'react';
import { CHAPTERS, ChapterId } from '../../utils/chapters';

interface ChapterNavigationProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
}

export const ChapterNavigation: React.FC<ChapterNavigationProps> = ({
  activeChapter,
  onSelectChapter,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectChapter(CHAPTERS[(idx + 1) % CHAPTERS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectChapter(CHAPTERS[(idx - 1 + CHAPTERS.length) % CHAPTERS.length].id);
    }
  };

  return (
    <nav
      aria-label="Classroom chapters"
      className="hidden shrink-0 border-b-2 border-dashed border-[#A9C7B1]/25 px-6 py-2 md:block lg:px-10"
    >
      <ul className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        {CHAPTERS.map((chapter, idx) => {
          const isActive = activeChapter === chapter.id;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex items-baseline gap-1.5 rounded-md px-2 py-0.5 transition-all ${
                  isActive
                    ? 'bg-[#EFD17C]/15 text-[#EFD17C]'
                    : 'text-[#F5F0DF]/85 hover:text-[#F5F0DF]'
                }`}
              >
                <span className="font-mono-code text-[10px] font-bold text-[#A9C7B1]/80">
                  {chapter.number}
                </span>
                <span className="font-chalk text-2xl font-bold tracking-wide">
                  {chapter.navLabel}
                </span>

                {/* Hand-drawn yellow chalk underline */}
                <svg
                  className={`pointer-events-none absolute -bottom-1 left-0 h-2 w-full overflow-visible transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-65'
                  }`}
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 3 6 Q 50 1 97 7"
                    fill="none"
                    stroke={isActive ? '#EFD17C' : '#A9C7B1'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
