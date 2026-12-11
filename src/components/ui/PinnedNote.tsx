import React from 'react';

interface PinnedNoteProps {
  children: React.ReactNode;
  className?: string;
  tilt?: 'left' | 'right' | 'none';
}

export const PinnedNote: React.FC<PinnedNoteProps> = ({
  children,
  className = '',
  tilt = 'right',
}) => {
  const tiltClass =
    tilt === 'right'
      ? 'md:rotate-[1deg]'
      : tilt === 'left'
        ? 'md:-rotate-[1deg]'
        : '';

  return (
    <div
      className={`notebook-sheet p-3.5 pl-8 sm:p-4 sm:pl-9 ${tiltClass} ${className}`}
    >
      {/* Red cartoon push-pin */}
      <div
        aria-hidden="true"
        className="mx-auto -mt-6 mb-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#3A2213] bg-[#E56B6F] shadow-[1px_2px_0_#3A2213]"
      />
      {children}
    </div>
  );
};
