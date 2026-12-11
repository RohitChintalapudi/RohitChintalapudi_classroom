import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ChalkCursorProps {
  activeColor: string;
  isEraser: boolean;
  isDrawMode: boolean;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

const MAX_PARTICLES = 36;

export const ChalkCursor: React.FC<ChalkCursorProps> = ({
  activeColor,
  isEraser,
  isDrawMode,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const colorRef = useRef(activeColor);
  const eraserRef = useRef(isEraser);
  const drawModeRef = useRef(isDrawMode);
  colorRef.current = activeColor;
  eraserRef.current = isEraser;
  drawModeRef.current = isDrawMode;

  useEffect(() => {
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!isFinePointer) return;

    document.body.classList.add('chalk-cursor-active');

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    const particles: DustParticle[] = [];

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let lastX = -100;
    let lastY = -100;
    let isPointerDown = false;
    let rafId = 0;

    const spawnParticles = (x: number, y: number, count: number) => {
      if (reducedMotion || !ctx) return;
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        particles.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.9,
          vy: 0.35 + Math.random() * 0.9,
          size: 1 + Math.random() * 1.8,
          alpha: 0.55 + Math.random() * 0.3,
          color: eraserRef.current ? '#A9C7B1' : colorRef.current,
        });
      }
    };

    const tick = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.024;
          if (p.alpha <= 0.02) {
            particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const x = e.clientX;
      const y = e.clientY;

      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, summary, input, textarea, [role="button"], [tabindex="0"]')
      );

      if (ringRef.current) {
        ringRef.current.style.opacity = interactive && !drawModeRef.current ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0) scale(${
          isPointerDown ? 0.85 : 1
        })`;
      }

      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist > 14 || (isPointerDown && drawModeRef.current && dist > 4)) {
        spawnParticles(x, y, drawModeRef.current && isPointerDown ? 2 : 1);
        lastX = x;
        lastY = y;
      }
    };

    const onPointerDown = () => {
      isPointerDown = true;
    };
    const onPointerUp = () => {
      isPointerDown = false;
    };
    const onMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.body.classList.remove('chalk-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
      />
      {/* Interactive hover chalk ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[61] hidden h-12 w-12 rounded-full border-2 border-dashed border-[#EFD17C]/85 opacity-0 transition-opacity duration-150 md:block"
      />
      {/* Tilted Big Chalk Stick / Eraser SVG whose tip aligns at pointer */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[62] hidden opacity-0 md:block"
        style={{ willChange: 'transform' }}
      >
        {isEraser ? (
          <svg
            width="58"
            height="58"
            viewBox="0 0 58 58"
            style={{ transform: 'translate(-8px, -8px)' }}
          >
            <rect
              x="6"
              y="14"
              width="42"
              height="19"
              rx="4"
              fill="#795137"
              stroke="#3A2213"
              strokeWidth="2.2"
              transform="rotate(-24 27 23)"
            />
            <rect
              x="7"
              y="28"
              width="40"
              height="7"
              rx="2"
              fill="#D5CEBD"
              transform="rotate(-24 27 23)"
            />
          </svg>
        ) : (
          <svg
            width="74"
            height="74"
            viewBox="0 0 74 74"
            style={{ transform: 'translate(-4px, -4px)' }}
          >
            {/* Big chalk stick angled so tip sits right at pointer */}
            <g transform="translate(4, 4) rotate(-38)">
              {/* Tip */}
              <polygon points="0,0 11,-7 11,7" fill={activeColor} opacity="0.96" />
              {/* Chalk body */}
              <rect
                x="10"
                y="-7.5"
                width="56"
                height="15"
                rx="3.5"
                fill={activeColor}
                stroke="rgba(16, 42, 34, 0.5)"
                strokeWidth="1.6"
              />
              {/* Chalk highlight & shadow edges */}
              <line
                x1="14"
                y1="-3.5"
                x2="61"
                y2="-3.5"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              <line
                x1="15"
                y1="4"
                x2="58"
                y2="4"
                stroke="#000000"
                strokeOpacity="0.18"
                strokeWidth="1.8"
              />
            </g>
          </svg>
        )}
      </div>
    </>
  );
};
