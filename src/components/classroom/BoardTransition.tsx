import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface BoardTransitionProps {
  isTransitioning: boolean;
}

export const BoardTransition: React.FC<BoardTransitionProps> = ({ isTransitioning }) => {
  const reducedMotion = useReducedMotion();

  if (!isTransitioning || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {/* Duster wipe cloud sweeping across the board */}
      <div
        className="animate-duster-wipe absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(245, 240, 223, 0.14) 45%, rgba(169, 199, 177, 0.18) 65%, transparent 100%)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
};
