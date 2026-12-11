import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  languages: { x: 20, y: 20 },
  frontend: { x: 80, y: 20 },
  backend: { x: 15, y: 51 },
  databases: { x: 85, y: 51 },
  genai: { x: 24, y: 82 },
  cs: { x: 76, y: 82 },
};

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState<string>(skills[0].id);

  const activeCategory = skills.find((s) => s.id === activeId) ?? skills[0];

  return (
    <section aria-labelledby="skills-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="03"
        title="The Engineering Toolkit"
        annotation="Hover or click a branch to inspect"
      />

      {/* Desktop: Hand-drawn Engineering Knowledge Map */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-12 lg:items-center">
        <div className="cartoon-chalk-box relative h-[310px] lg:col-span-7">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {skills.map((cat) => {
              const pos = NODE_POSITIONS[cat.id];
              const isSelected = cat.id === activeId;
              return (
                <path
                  key={cat.id}
                  d={`M 50 50 Q ${(50 + pos.x) / 2} ${50 + (pos.y - 50) * 0.25} ${pos.x} ${pos.y}`}
                  fill="none"
                  stroke={isSelected ? '#EFD17C' : '#A9C7B1'}
                  strokeOpacity={isSelected ? 1 : 0.4}
                  strokeWidth={isSelected ? 1.1 : 0.55}
                  strokeDasharray={isSelected ? 'none' : '1.6 1.6'}
                />
              );
            })}
          </svg>

          {/* Center Core Node */}
          <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-[#EFD17C] bg-[#193F32] px-4 py-2 text-center shadow-[4px_4px_0_#0B1D17]">
            <span className="font-mono-code block text-[9px] font-bold tracking-widest text-[#A9C7B1] uppercase">
              Core
            </span>
            <span className="font-chalk text-2xl font-bold text-[#F5F0DF]">
              Software Eng.
            </span>
          </div>

          {/* Branch Nodes */}
          {skills.map((cat) => {
            const pos = NODE_POSITIONS[cat.id];
            const isSelected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                onMouseEnter={() => setActiveId(cat.id)}
                onFocus={() => setActiveId(cat.id)}
                aria-pressed={isSelected}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className={`cartoon-btn absolute z-10 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 text-left ${
                  isSelected
                    ? 'scale-105 border-[#EFD17C] bg-[#EFD17C] text-[#102A22]'
                    : 'border-[#A9C7B1] bg-[#102A22] text-[#F5F0DF] hover:border-[#EFD17C]'
                }`}
              >
                <span className="font-chalk block text-xl font-bold leading-none">
                  {cat.shortTitle}
                </span>
                <span
                  className={`font-mono-code mt-0.5 block text-[9px] font-bold ${
                    isSelected ? 'text-[#193F32]' : 'text-[#A9C7B1]'
                  }`}
                >
                  {cat.items.length} tools
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Inspector */}
        <div className="cartoon-chalk-box-yellow p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b-2 border-dashed border-[#A9C7B1]/25 pb-2">
            <span className="font-mono-code text-[11px] font-bold tracking-widest text-[#A9C7B1] uppercase">
              Selected Branch
            </span>
            <span
              className="h-3.5 w-3.5 rounded-full border-2 border-[#102A22]"
              style={{ backgroundColor: activeCategory.color }}
              aria-hidden="true"
            />
          </div>

          <h3 className="font-chalk mt-3 text-3xl font-bold text-[#EFD17C]">
            {activeCategory.title}
          </h3>
          <p className="mt-1 text-xs text-[#F5F0DF]/85 sm:text-sm">
            {activeCategory.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {activeCategory.items.map((item) => (
              <li
                key={item}
                className="font-mono-code rounded-md border-2 border-[#A9C7B1]/50 bg-[#102A22] px-2.5 py-1 text-xs font-semibold text-[#F5F0DF] shadow-[2px_2px_0_#0B1D17]"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="font-note mt-5 text-base text-[#A9C7B1]">
            * Strong fundamentals turn unfamiliar tools into fast reads.
          </p>
        </div>
      </div>

      {/* Mobile: Compact Accordion */}
      <div className="space-y-2.5 lg:hidden">
        {skills.map((cat) => {
          const isOpen = cat.id === activeId;
          return (
            <div key={cat.id} className="cartoon-chalk-box overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveId(isOpen ? '' : cat.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left"
              >
                <span className="font-chalk text-2xl font-bold text-[#EFD17C]">
                  {cat.title}
                </span>
                {isOpen ? (
                  <ChevronDown size={18} className="shrink-0 text-[#EFD17C]" />
                ) : (
                  <ChevronRight size={18} className="shrink-0 text-[#A9C7B1]" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-dashed border-[#A9C7B1]/25 px-4 py-2.5">
                  <ul className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono-code rounded border border-[#A9C7B1]/40 bg-[#193F32] px-2 py-0.5 text-xs text-[#F5F0DF]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
