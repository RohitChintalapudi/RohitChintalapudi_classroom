import { useCallback, useRef, useState } from 'react';

export interface ChalkOption {
  id: string;
  name: string;
  hex: string;
}

export const CHALK_COLORS: ChalkOption[] = [
  { id: 'white', name: 'White chalk', hex: '#F5F0DF' },
  { id: 'yellow', name: 'Yellow chalk', hex: '#EFD17C' },
  { id: 'pink', name: 'Pink chalk', hex: '#E5A0A5' },
  { id: 'blue', name: 'Blue chalk', hex: '#9DC8DF' },
  { id: 'green', name: 'Green chalk', hex: '#A9C7B1' },
];

const COLOR_STORAGE_KEY = 'classroom_chalk_color';

export function useDrawingCanvas() {
  const [isDrawMode, setIsDrawMode] = useState(false);
  const [activeColor, setActiveColor] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(COLOR_STORAGE_KEY);
      if (saved && CHALK_COLORS.some((c) => c.hex === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return CHALK_COLORS[0].hex;
  });
  const [isEraser, setIsEraser] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  const selectColor = useCallback((hex: string) => {
    setActiveColor(hex);
    setIsEraser(false);
    setIsDrawMode(true);
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, hex);
    } catch {
      // Ignore
    }
  }, []);

  const activateEraser = useCallback(() => {
    setIsEraser(true);
    setIsDrawMode(true);
  }, []);

  const toggleDrawMode = useCallback(() => {
    setIsDrawMode((prev) => !prev);
  }, []);

  const pushHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx || canvas.width === 0 || canvas.height === 0) return;

    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    if (historyRef.current.length >= 25) {
      historyRef.current.shift();
    }
    historyRef.current.push(snapshot);
    setCanUndo(true);
    setHasDrawing(true);
  }, []);

  const undo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prev = historyRef.current.pop();
    if (!ctx || !prev) return;
    ctx.putImageData(prev, 0, 0);
    setCanUndo(historyRef.current.length > 0);
  }, []);

  const clearBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (hasDrawing && canvas.width > 0 && canvas.height > 0) {
      const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      if (historyRef.current.length >= 25) historyRef.current.shift();
      historyRef.current.push(snapshot);
      setCanUndo(true);
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawing(false);
  }, [hasDrawing]);

  return {
    canvasRef,
    isDrawMode,
    setIsDrawMode,
    toggleDrawMode,
    activeColor,
    isEraser,
    canUndo,
    hasDrawing,
    selectColor,
    activateEraser,
    pushHistory,
    undo,
    clearBoard,
  };
}
