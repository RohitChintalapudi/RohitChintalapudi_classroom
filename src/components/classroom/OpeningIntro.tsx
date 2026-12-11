import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface OpeningIntroProps {
  onComplete: () => void;
}

export const OpeningIntro: React.FC<OpeningIntroProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const sessionRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      const timer = window.setTimeout(onComplete, 100);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      const path = underlineRef.current;
      const length = path ? path.getTotalLength() : 420;
      if (path) {
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      }

      tl.fromTo(
        containerRef.current,
        { opacity: 1 },
        { opacity: 1, duration: 0.15 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.75,
            ease: 'power2.out',
          }
        )
        .to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.42,
            ease: 'power2.inOut',
          },
          '-=0.2'
        )
        .fromTo(
          sessionRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power1.out' },
          '-=0.15'
        )
        .to(containerRef.current, {
          opacity: 0,
          duration: 0.42,
          delay: 0.25,
          ease: 'power2.inOut',
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-label="Classroom opening"
      style={{ position: 'fixed', inset: 0, zIndex: 50 }}
      className="greenboard-surface flex flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-mono-code mb-3 text-xs tracking-[0.26em] text-[#A9C7B1] uppercase">
        Room 101 · Engineering &amp; AI
      </p>

      <h1
        ref={titleRef}
        className="font-chalk chalk-glow text-5xl font-bold tracking-tight text-[#F5F0DF] sm:text-7xl"
      >
        The Developer&apos;s Classroom.
      </h1>

      <svg
        className="mx-auto mt-2 h-6 w-80 max-w-full overflow-visible"
        viewBox="0 0 360 22"
        aria-hidden="true"
      >
        <path
          ref={underlineRef}
          d="M 8 14 Q 140 4 352 13"
          fill="none"
          stroke="#EFD17C"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </svg>

      <p
        ref={sessionRef}
        className="font-note mt-5 text-2xl tracking-wide text-[#EFD17C]"
      >
        Class is now in session.
      </p>

      <button
        type="button"
        onClick={onComplete}
        className="fixed right-6 bottom-6 font-mono-code text-xs tracking-widest text-[#F5F0DF]/70 transition hover:text-[#EFD17C]"
      >
        SKIP INTRO →
      </button>
    </div>
  );
};
