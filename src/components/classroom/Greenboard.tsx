import React from 'react';

interface GreenboardProps {
  children: React.ReactNode;
}

export const Greenboard: React.FC<GreenboardProps> = ({ children }) => {
  return (
    <div className="cartoon-frame mx-auto flex min-h-0 w-full max-w-[1220px] flex-1 flex-col">
      {/* Corner cartoon wooden/brass rivets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 z-20 h-2.5 w-2.5 rounded-full border border-[#3A2213] bg-[#EFD17C]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 z-20 h-2.5 w-2.5 rounded-full border border-[#3A2213] bg-[#EFD17C]"
      />

      <div className="greenboard-surface relative flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Fine-grained slate SVG filter texture */}
        <svg className="greenboard-grain h-full w-full" aria-hidden="true">
          <filter id="chalkboard-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#chalkboard-noise)" />
        </svg>

        {/* Faint erased writing ghosts & cartoon chalk doodles */}
        <div className="erased-ghosts" aria-hidden="true">
          <span className="font-chalk absolute top-14 right-10 -rotate-6 text-4xl text-[#F5F0DF]">
            O(n log n) ★
          </span>
          <span className="font-note absolute bottom-16 left-8 rotate-3 text-2xl text-[#A9C7B1]">
            AST → pgvector → RAG
          </span>
          <span className="font-chalk absolute top-1/2 left-1/3 -rotate-3 text-5xl text-[#F5F0DF]">
            f(x) = code²
          </span>
        </div>

        {/* Main interactive board content */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};
