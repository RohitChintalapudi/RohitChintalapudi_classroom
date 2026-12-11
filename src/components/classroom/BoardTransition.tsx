import React from 'react';

interface BoardTransitionProps {
  isTransitioning: boolean;
}

// Removed the shining sweep transition; chapter changes now use direct chalk-write animations.
export const BoardTransition: React.FC<BoardTransitionProps> = () => null;
