import React, { useEffect, useState } from 'react';

export const ClassroomClock: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  const formatted = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className="inline-flex items-center gap-2.5 rounded-full border border-[#795137]/50 bg-[#193F32]/70 px-3 py-1 text-xs text-[#F5F0DF]/90 shadow-inner"
      title="Classroom wall clock (your local time)"
      aria-label={`Local time ${formatted}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="#F4E9D5"
          stroke="#795137"
          strokeWidth="2"
        />
        <line
          x1="12"
          y1="12"
          x2="12"
          y2="7"
          stroke="#193F32"
          strokeWidth="1.8"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 12 12)`}
        />
        <line
          x1="12"
          y1="12"
          x2="12"
          y2="5"
          stroke="#193F32"
          strokeWidth="1.3"
          strokeLinecap="round"
          transform={`rotate(${minDeg} 12 12)`}
        />
        <line
          x1="12"
          y1="12"
          x2="12"
          y2="4.5"
          stroke="#B76D55"
          strokeWidth="0.9"
          strokeLinecap="round"
          transform={`rotate(${secDeg} 12 12)`}
        />
        <circle cx="12" cy="12" r="1.2" fill="#795137" />
      </svg>
      <span className="font-mono-code text-[11px] tracking-wider text-[#EFD17C]">
        {formatted}
      </span>
    </div>
  );
};
