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
        className="pointer-events-none fixed top-0 left-0 z-[61] hidden h-8 w-8 rounded-full border-2 border-dashed border-[#EFD17C]/80 opacity-0 transition-opacity duration-150 md:block"
      />
      {/* Tilted Chalk Stick / Eraser SVG whose tip aligns exactly at (0, 0) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[62] hidden opacity-0 md:block"
        style={{ willChange: 'transform' }}
      >
        {isEraser ? (
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            style={{ transform: 'translate(-4px, -4px)' }}
          >
            <rect
              x="2"
              y="6"
              width="22"
              height="11"
              rx="2"
              fill="#795137"
              stroke="#4D311E"
              strokeWidth="1.2"
              transform="rotate(-24 13 11)"
            />
            <rect
              x="3"
              y="14"
              width="20"
              height="4"
              rx="1"
              fill="#D5CEBD"
              transform="rotate(-24 13 11)"
            />
          </svg>
        ) : (
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            style={{ transform: 'translate(-2px, -2px)' }}
          >
            {/* Chalk stick angled so bottom-left tip sits at (2, 2) */}
            <g transform="translate(2, 2) rotate(-38)">
              {/* Tip */}
              <polygon points="0,0 5,-3 5,3" fill={activeColor} opacity="0.92" />
              {/* Chalk body */}
              <rect
                x="4.5"
                y="-3.5"
                width="24"
                height="7"
                rx="1.5"
                fill={activeColor}
                stroke="rgba(16, 42, 34, 0.35)"
                strokeWidth="0.8"
              />
              {/* Subtle chalk texture edge */}
              <line
                x1="7"
                y1="-1.5"
                x2="25"
                y2="-1.5"
                stroke="#FFFFFF"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <line
                x1="8"
                y1="1.8"
                x2="23"
                y2="1.8"
                stroke="#000000"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </g>
          </svg>
        )}
      </div>
    </>
  );
};
