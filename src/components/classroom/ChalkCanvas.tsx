import React, { useEffect, useRef } from 'react';

interface ChalkCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isDrawMode: boolean;
  activeColor: string;
  isEraser: boolean;
  onStrokeStart: () => void;
  onStrokeMove?: () => void;
}

export const ChalkCanvas: React.FC<ChalkCanvasProps> = ({
  canvasRef,
  isDrawMode,
  activeColor,
  isEraser,
  onStrokeStart,
  onStrokeMove,
}) => {
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Preserve existing drawing on resize
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (tempCanvas.width > 0 && tempCanvas.height > 0) {
          ctx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
        }
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }
    return () => observer.disconnect();
  }, [canvasRef]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawMode) return;
    onStrokeStart();
    isDrawingRef.current = true;
    lastPointRef.current = getLocalPoint(e);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawMode || !isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const last = lastPointRef.current;
    if (!ctx || !last) return;

    const current = getLocalPoint(e);

    ctx.save();
    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 28;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(current.x, current.y);
      ctx.stroke();
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(current.x, current.y);
      ctx.stroke();

      // Subtle chalk grain speckles along the stroke
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = activeColor;
      for (let i = 0; i < 2; i++) {
        const ox = (Math.random() - 0.5) * 4;
        const oy = (Math.random() - 0.5) * 4;
        ctx.fillRect(current.x + ox, current.y + oy, 1.4, 1.4);
      }
    }
    ctx.restore();

    lastPointRef.current = current;
    onStrokeMove?.();
  };

  const endStroke = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endStroke}
      onPointerCancel={endStroke}
      aria-label="Interactive chalkboard drawing layer"
      className={`absolute inset-0 z-20 h-full w-full ${
        isDrawMode
          ? 'pointer-events-auto touch-none cursor-crosshair'
          : 'pointer-events-none'
      }`}
    />
  );
};
