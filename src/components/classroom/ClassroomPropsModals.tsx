import React, { useEffect, useState } from 'react';
import { ArrowLeft, Clock, Layers } from 'lucide-react';
import { InteractiveBook } from './InteractiveBook';

const TIME_PRINCIPLES = [
  '01. Respect user time — aim for sub-second responses and zero friction.',
  '02. Consistency beats intensity: small daily engineering lessons compound.',
  '03. Measure latency and bottlenecks before optimizing; let data guide you.',
  '04. Make time to mentor, document, and leave codebases clearer than you found them.',
];

const HUMANKIND_PRINCIPLES = [
  {
    title: '01. Technology Serves People',
    body: 'Every line of code should reduce friction, amplify human potential, and respect the person on the other side of the screen.',
  },
  {
    title: '02. Empathy Before Architecture',
    body: 'The best engineering begins by listening — understanding real human needs before choosing a database, framework, or model.',
  },
  {
    title: '03. Share Knowledge Freely',
    body: 'A classroom grows stronger when everyone teaches and learns together. Open-source and mentorship multiply impact.',
  },
  {
    title: '04. Integrity in Craft',
    body: 'Write honest, maintainable systems even when nobody is reviewing the commit. Reliability is a form of respect.',
  },
  {
    title: '05. Curiosity & Humility',
    body: 'Stay curious enough to ask beginner questions, and humble enough to learn from every mistake.',
  },
];

const SHELF_ITEMS = [
  {
    id: 'chalk-box',
    name: 'Box of Dustless Chalk',
    icon: '🖍️',
    note: 'Five colors ready on the tray — pick one and sketch your ideas on the board.',
  },
  {
    id: 'compass',
    name: 'Drafting Compass',
    icon: '🧭',
    note: 'Precision in geometry, data structures, and system architecture.',
  },
  {
    id: 'mug',
    name: 'Late-Night Chai / Coffee',
    icon: '☕',
    note: 'Fuel for debugging WebRTC sockets, AST parsers, and LangGraph workflows.',
  },
  {
    id: 'plant',
    name: 'Classroom Desk Plant',
    icon: '🪴',
    note: 'Small daily habits compound into great engineering over time.',
  },
];

/* ---------------- 1. Center-Stage Analog Clock ---------------- */
export const FocusedClockStage: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const secDeg = now.getSeconds() * 6;
  const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const dateString = now.toLocaleDateString([], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="clock-stage-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-clock-center cartoon-frame w-full max-w-2xl bg-[#193F32]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="greenboard-surface grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-12 sm:p-8">
          {/* Left: Enlarged Live Analog Clock */}
          <div className="text-center sm:col-span-5">
            <svg
              width="190"
              height="190"
              viewBox="0 0 120 120"
              className="mx-auto drop-shadow-[5px_7px_0_#0B1D17]"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="54" fill="#8A5A3B" stroke="#2D1A0E" strokeWidth="4" />
              <circle cx="60" cy="60" r="46" fill="#F4E9D5" stroke="#2D1A0E" strokeWidth="2.5" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="18"
                  x2="60"
                  y2={deg % 90 === 0 ? '25' : '22'}
                  stroke="#193F32"
                  strokeWidth={deg % 90 === 0 ? '2.8' : '1.4'}
                  strokeLinecap="round"
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="34"
                stroke="#193F32"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`rotate(${hrDeg} 60 60)`}
              />
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="24"
                stroke="#285044"
                strokeWidth="2.8"
                strokeLinecap="round"
                transform={`rotate(${minDeg} 60 60)`}
              />
              <line
                x1="60"
                y1="66"
                x2="60"
                y2="21"
                stroke="#D15B56"
                strokeWidth="1.6"
                strokeLinecap="round"
                transform={`rotate(${secDeg} 60 60)`}
              />
              <circle cx="60" cy="60" r="3.5" fill="#2D1A0E" />
            </svg>

            <h3
              id="clock-stage-title"
              className="font-chalk mt-3 text-4xl font-bold text-[#EFD17C]"
            >
              {timeString}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#F5F0DF]">{dateString}</p>
            <p className="font-mono-code mt-0.5 text-[10px] text-[#A9C7B1]">
              {tz}
            </p>
          </div>

          {/* Right: Time & Discipline Principles */}
          <div className="space-y-3 sm:col-span-7">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#EFD17C] uppercase">
              <Clock size={13} />
              Time &amp; Engineering Principles
            </span>

            <ul className="space-y-2 border-t-2 border-dashed border-[#A9C7B1]/25 pt-3">
              {TIME_PRINCIPLES.map((line) => (
                <li
                  key={line}
                  className="font-note text-base leading-snug text-[#F5F0DF] sm:text-lg"
                >
                  {line}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onClose}
              className="cartoon-btn mt-2 inline-flex items-center gap-1.5 bg-[#EFD17C] px-4 py-1.5 font-mono-code text-xs font-bold text-[#102A22]"
            >
              <ArrowLeft size={14} />
              <span>Back to Classroom</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. Center-Stage Interactive 5-Page Book ---------------- */
export const FocusedBookStage: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  return <InteractiveBook onClose={onClose} />;
};

/* ---------------- 3. Center-Stage Gliding Classroom Shelf ---------------- */
export const FocusedShelfStage: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  const [selected, setSelected] = useState(SHELF_ITEMS[0]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shelf-stage-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-shelf-center w-full max-w-lg rounded-xl border-4 border-[#3A2213] bg-[#8A5A3B] p-5 shadow-[8px_10px_0_#0B1D17]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#3A2213]/40 pb-2.5 text-[#F4E9D5]">
          <span
            id="shelf-stage-title"
            className="font-chalk inline-flex items-center gap-2 text-3xl font-bold"
          >
            <Layers size={20} className="text-[#EFD17C]" />
            Classroom Shelf &amp; Rack
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cartoon-btn inline-flex items-center gap-1 bg-[#193F32] px-3 py-1 font-mono-code text-[11px] font-bold text-[#EFD17C]"
          >
            <ArrowLeft size={12} />
            Back
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SHELF_ITEMS.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`cartoon-btn flex flex-col items-center gap-1.5 p-3 text-center ${
                  active
                    ? 'border-[#3A2213] bg-[#EFD17C] text-[#102A22]'
                    : 'border-[#3A2213] bg-[#F4E9D5] text-[#193F32] hover:bg-[#FFF8E8]'
                }`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-note text-xs font-bold leading-tight">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border-2 border-[#3A2213] bg-[#193F32] p-4 text-[#F5F0DF]">
          <span className="font-mono-code block text-[10px] font-bold tracking-widest text-[#EFD17C] uppercase">
            On the Shelf · {selected.name}
          </span>
          <p className="font-note mt-1 text-lg text-[#F5F0DF]">{selected.note}</p>
        </div>
      </div>
    </div>
  );
};
