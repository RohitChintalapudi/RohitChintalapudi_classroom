import React from 'react';

interface HandwrittenHeadingProps {
  chapterNumber: string;
  title: string;
  annotation?: string;
}

export const HandwrittenHeading: React.FC<HandwrittenHeadingProps> = ({
  chapterNumber,
  title,
  annotation,
}) => {
  return (
    <header className="mb-2.5 flex flex-col justify-between gap-1 border-b-2 border-dashed border-[#A9C7B1]/25 pb-1.5 sm:flex-row sm:items-end">
      <div>
        <span className="font-mono-code block text-[10px] font-bold tracking-[0.2em] text-[#A9C7B1] uppercase">
          Chapter {chapterNumber} · The Developer&apos;s Classroom
        </span>
        <h2 className="font-chalk chalk-glow mt-0.5 text-2xl font-bold tracking-tight text-[#F5F0DF] sm:text-3xl">
          {title}
          <span className="text-[#EFD17C]">.</span>
        </h2>
        <svg
          className="mt-0.5 h-2 w-48 max-w-full overflow-visible"
          viewBox="0 0 300 10"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 2 6 Q 110 1 298 6"
            fill="none"
            stroke="#EFD17C"
            strokeWidth="2.8"
            strokeLinecap="round"
            className="animate-chalk-underline"
          />
        </svg>
      </div>
      {annotation && (
        <p className="font-note -rotate-1 text-sm text-[#EFD17C] sm:text-base">
          {annotation}
        </p>
      )}
    </header>
  );
};
