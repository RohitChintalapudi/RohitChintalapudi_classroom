import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CHAPTERS, ChapterId } from '../../utils/chapters';

interface MobileNavigationProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  activeChapter,
  onSelectChapter,
}) => {
  const [open, setOpen] = useState(false);
  const current = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  const handleSelect = (id: ChapterId) => {
    onSelectChapter(id);
    setOpen(false);
  };

  return (
    <div className="border-b border-[#A9C7B1]/20 px-4 py-3 md:hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="font-mono-code block text-[10px] tracking-widest text-[#A9C7B1]">
            CHAPTER {current.number}
          </span>
          <span className="font-chalk truncate text-2xl font-bold text-[#EFD17C]">
            {current.navLabel} — {current.chapterTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-chapter-menu"
          aria-label={open ? 'Close chapter menu' : 'Open chapter menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#A9C7B1]/35 bg-[#102A22]/60 text-[#F5F0DF]"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-chapter-menu"
          aria-label="Mobile classroom chapters"
          className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#A9C7B1]/15 pt-3"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleSelect(chapter.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between rounded px-3 py-2 text-left transition ${
                  isActive
                    ? 'bg-[#EFD17C]/15 text-[#EFD17C] ring-1 ring-[#EFD17C]/40'
                    : 'text-[#F5F0DF]/85 hover:bg-[#285044]/40'
                }`}
              >
                <span className="font-chalk text-xl font-semibold">
                  {chapter.navLabel}
                </span>
                <span className="font-mono-code text-[11px] text-[#A9C7B1]">
                  CH. {chapter.number}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
