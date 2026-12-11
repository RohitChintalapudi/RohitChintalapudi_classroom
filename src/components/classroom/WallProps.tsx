import React, { useEffect, useState } from 'react';

interface WallPropsLayerProps {
  onOpenClock: () => void;
  onOpenBooks: () => void;
  onOpenShelf: () => void;
}

export const WallPropsLayer: React.FC<WallPropsLayerProps> = ({
  onOpenClock,
  onOpenBooks,
  onOpenShelf,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const secDeg = now.getSeconds() * 6;
  const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;

  return (
    <div
      aria-label="Interactive classroom wall props"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
    >
      {/* 1. TOP-LEFT: Physical Hanging Cartoon Analog Wall Clock */}
      <button
        type="button"
        onClick={onOpenClock}
        title="Click the wall clock to inspect local time"
        aria-label="Hanging analog wall clock — click to enlarge"
        className="pointer-events-auto group absolute top-3 left-3 transition-transform duration-200 hover:scale-105 focus-visible:scale-105"
      >
        <svg
          width="116"
          height="132"
          viewBox="0 0 116 132"
          className="drop-shadow-[4px_6px_0_rgba(0,0,0,0.48)]"
        >
          {/* Wall nail & hanging cord */}
          <circle cx="58" cy="8" r="4" fill="#EFD17C" stroke="#2D1A0E" strokeWidth="2" />
          <path
            d="M58 10 L36 30 M58 10 L80 30"
            stroke="#3A2213"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Wooden clock rim */}
          <circle
            cx="58"
            cy="74"
            r="48"
            fill="#8A5A3B"
            stroke="#2D1A0E"
            strokeWidth="3.5"
          />
          {/* Cream clock face */}
          <circle
            cx="58"
            cy="74"
            r="40"
            fill="#F4E9D5"
            stroke="#2D1A0E"
            strokeWidth="2.5"
          />
          {/* Hour ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="58"
              y1="38"
              x2="58"
              y2={deg % 90 === 0 ? '45' : '42'}
              stroke="#193F32"
              strokeWidth={deg % 90 === 0 ? '2.8' : '1.4'}
              strokeLinecap="round"
              transform={`rotate(${deg} 58 74)`}
            />
          ))}
          {/* Live ticking hands */}
          <line
            x1="58"
            y1="74"
            x2="58"
            y2="52"
            stroke="#193F32"
            strokeWidth="3.6"
            strokeLinecap="round"
            transform={`rotate(${hrDeg} 58 74)`}
          />
          <line
            x1="58"
            y1="74"
            x2="58"
            y2="43"
            stroke="#285044"
            strokeWidth="2.4"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 58 74)`}
          />
          <line
            x1="58"
            y1="79"
            x2="58"
            y2="40"
            stroke="#D15B56"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 58 74)`}
          />
          <circle cx="58" cy="74" r="3.2" fill="#2D1A0E" />
        </svg>
      </button>

      {/* 2. BOTTOM-LEFT: Physical Stack of Cartoon Books */}
      <button
        type="button"
        onClick={onOpenBooks}
        title="Click the stack of books to open Principles for Humankind"
        aria-label="Stack of books — click to open"
        className="pointer-events-auto group absolute bottom-3 left-2 transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 focus-visible:scale-105"
      >
        <svg
          width="136"
          height="112"
          viewBox="0 0 136 112"
          className="drop-shadow-[4px_6px_0_rgba(0,0,0,0.5)]"
        >
          {/* Bottom thick book (deep green) */}
          <rect
            x="10"
            y="78"
            width="114"
            height="24"
            rx="4"
            fill="#285044"
            stroke="#102A22"
            strokeWidth="3"
          />
          <rect x="20" y="83" width="94" height="5" rx="2" fill="#F4E9D5" />
          <line x1="22" y1="94" x2="88" y2="94" stroke="#EFD17C" strokeWidth="2.5" strokeLinecap="round" />

          {/* Middle book (warm terracotta/red) */}
          <rect
            x="16"
            y="53"
            width="102"
            height="23"
            rx="4"
            fill="#B75D4C"
            stroke="#2D1A0E"
            strokeWidth="3"
          />
          <rect x="24" y="58" width="84" height="5" rx="2" fill="#F4E9D5" />
          <line x1="26" y1="68" x2="72" y2="68" stroke="#F4E9D5" strokeWidth="2" strokeLinecap="round" />

          {/* Top book (mustard/ochre) slightly tilted */}
          <g transform="rotate(-4 68 38)">
            <rect
              x="20"
              y="28"
              width="94"
              height="22"
              rx="4"
              fill="#D9A84E"
              stroke="#2D1A0E"
              strokeWidth="3"
            />
            <rect x="28" y="33" width="76" height="4.5" rx="2" fill="#FFF8E8" />
            {/* Ribbon bookmark */}
            <path
              d="M92 48 L92 64 L97 59 L102 64 L102 48 Z"
              fill="#E56B6F"
              stroke="#2D1A0E"
              strokeWidth="1.8"
            />
          </g>
        </svg>
      </button>

      {/* 3. RIGHT SIDE: Physical Cartoon Wooden Shelf / Rack with Items */}
      <button
        type="button"
        onClick={onOpenShelf}
        title="Click the wooden shelf to inspect classroom items"
        aria-label="Wooden wall shelf with plant, books, and mug — click to inspect"
        className="pointer-events-auto group absolute top-1/3 right-2 transition-transform duration-200 hover:scale-105 focus-visible:scale-105"
      >
        <svg
          width="134"
          height="140"
          viewBox="0 0 134 140"
          className="drop-shadow-[4px_6px_0_rgba(0,0,0,0.5)]"
        >
          {/* Potted plant on left of shelf */}
          <path
            d="M24 72 L30 92 L46 92 L52 72 Z"
            fill="#C97353"
            stroke="#2D1A0E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M38 72 C32 58, 22 54, 24 44 C32 48, 36 58, 38 72 Z"
            fill="#6FA87B"
            stroke="#102A22"
            strokeWidth="2.2"
          />
          <path
            d="M38 72 C44 56, 54 50, 52 40 C44 46, 40 58, 38 72 Z"
            fill="#8BC496"
            stroke="#102A22"
            strokeWidth="2.2"
          />

          {/* Upright books on middle of shelf */}
          <rect
            x="60"
            y="46"
            width="14"
            height="46"
            rx="2"
            fill="#9DC8DF"
            stroke="#102A22"
            strokeWidth="2.4"
          />
          <rect
            x="75"
            y="52"
            width="13"
            height="40"
            rx="2"
            fill="#EFD17C"
            stroke="#2D1A0E"
            strokeWidth="2.4"
          />

          {/* Coffee mug on right of shelf */}
          <rect
            x="95"
            y="70"
            width="20"
            height="22"
            rx="3"
            fill="#F4E9D5"
            stroke="#2D1A0E"
            strokeWidth="2.4"
          />
          <path
            d="M115 75 C122 75, 122 86, 115 86"
            fill="none"
            stroke="#2D1A0E"
            strokeWidth="2.4"
          />

          {/* Wooden shelf plank */}
          <rect
            x="8"
            y="92"
            width="118"
            height="13"
            rx="3"
            fill="#A5794F"
            stroke="#2D1A0E"
            strokeWidth="3"
          />
          {/* Shelf support brackets */}
          <path
            d="M24 105 L24 126 L38 105 Z"
            fill="#653F26"
            stroke="#2D1A0E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M110 105 L110 126 L96 105 Z"
            fill="#653F26"
            stroke="#2D1A0E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};
