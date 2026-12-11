import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, Layers, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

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

/* ---------------- 1. Interactive Analog Clock Modal ---------------- */
export const AnalogClockModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    if (!isOpen) return;
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [isOpen]);

  if (!isOpen) return null;

  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr = now.getHours() % 12;

  const secDeg = sec * 6;
  const minDeg = min * 6 + sec * 0.1;
  const hrDeg = hr * 30 + min * 0.5;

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
      aria-labelledby="clock-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A22]/80 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop cartoon-chalk-box-yellow w-full max-w-sm bg-[#193F32] p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-dashed border-[#A9C7B1]/25 pb-2">
          <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] font-bold text-[#EFD17C] uppercase">
            <Clock size={14} />
            Classroom Wall Clock
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close clock modal"
            className="rounded p-1 text-[#F5F0DF] hover:bg-[#102A22]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Large Cartoon Analog Clock */}
        <svg
          width="170"
          height="170"
          viewBox="0 0 120 120"
          className="mx-auto my-4 drop-shadow-[4px_5px_0_#0B1D17]"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="54" fill="#795137" stroke="#3A2213" strokeWidth="4" />
          <circle cx="60" cy="60" r="46" fill="#F4E9D5" stroke="#3A2213" strokeWidth="2.5" />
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
          <circle cx="60" cy="60" r="3.5" fill="#3A2213" />
        </svg>

        <h3
          id="clock-modal-title"
          className="font-chalk text-4xl font-bold text-[#EFD17C]"
        >
          {timeString}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#F5F0DF]">{dateString}</p>
        <p className="font-mono-code mt-1 text-[10px] text-[#A9C7B1]">
          {tz} · Class is in session
        </p>
      </div>
    </div>
  );
};

/* ---------------- 2. Animated Open Book Modal ---------------- */
export const OpenBookModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A22]/85 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-book-open w-full max-w-2xl rounded-xl border-4 border-[#3A2213] bg-[#795137] p-2.5 shadow-[8px_10px_0_#0B1D17]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Two-Page Open Book Spread */}
        <div className="grid grid-cols-1 divide-y-2 divide-[#795137]/30 rounded-lg border-2 border-[#3A2213] bg-[#F4E9D5] text-[#193F32] md:grid-cols-2 md:divide-x-2 md:divide-y-0">
          {/* Left Page: Principles for Humankind */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between border-b-2 border-[#795137]/25 pb-2">
              <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#795137] uppercase">
                <BookOpen size={13} />
                Book of Principles
              </span>
              <span className="font-note text-xs text-[#795137]">Page 01</span>
            </div>

            <h3
              id="book-modal-title"
              className="font-chalk mt-2 text-3xl font-bold text-[#193F32]"
            >
              For Humankind &amp; Craft
            </h3>

            <ul className="mt-3 space-y-2.5">
              {HUMANKIND_PRINCIPLES.slice(0, 3).map((p) => (
                <li key={p.title}>
                  <span className="font-chalk block text-xl font-bold text-[#795137]">
                    {p.title}
                  </span>
                  <p className="text-xs leading-snug text-[#285044]">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Page: Continued + Engineering Notes */}
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#795137]/25 pb-2">
                <span className="font-note text-xs text-[#795137]">Page 02</span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close open book"
                  className="rounded p-0.5 text-[#5C3C27] hover:bg-[#795137]/15"
                >
                  <X size={18} />
                </button>
              </div>

              <ul className="mt-3 space-y-2.5">
                {HUMANKIND_PRINCIPLES.slice(3).map((p) => (
                  <li key={p.title}>
                    <span className="font-chalk block text-xl font-bold text-[#795137]">
                      {p.title}
                    </span>
                    <p className="text-xs leading-snug text-[#285044]">{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded border border-dashed border-[#795137]/45 bg-[#EAE0C8] p-2.5">
              <span className="font-mono-code block text-[9px] font-bold tracking-widest text-[#795137] uppercase">
                Classroom Motto
              </span>
              <p className="font-note text-base font-bold text-[#193F32]">
                &ldquo;{PORTFOLIO_DATA.brand.tagline}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. Interactive Classroom Shelf / Rack Modal ---------------- */
export const ClassroomShelfModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState(SHELF_ITEMS[0]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shelf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A22]/85 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop w-full max-w-lg rounded-xl border-4 border-[#3A2213] bg-[#8A5A3B] p-5 shadow-[6px_8px_0_#0B1D17]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#3A2213]/40 pb-2.5 text-[#F4E9D5]">
          <span
            id="shelf-modal-title"
            className="font-chalk inline-flex items-center gap-2 text-3xl font-bold"
          >
            <Layers size={20} className="text-[#EFD17C]" />
            Classroom Shelf &amp; Rack
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shelf modal"
            className="rounded p-1 text-[#F4E9D5] hover:bg-[#3A2213]/30"
          >
            <X size={18} />
          </button>
        </div>

        {/* Wooden Shelf Compartments */}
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

        {/* Selected Shelf Item Note */}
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
