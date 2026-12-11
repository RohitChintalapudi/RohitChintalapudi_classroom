import React, { useState } from 'react';
import { ArchitectureStage } from '../../data/portfolio';

interface ChalkDiagramProps {
  type: 'nexora' | 'chatly' | 'learnflow';
  stages: ArchitectureStage[];
}

export const ChalkDiagram: React.FC<ChalkDiagramProps> = ({ type, stages }) => {
  const [selectedStage, setSelectedStage] = useState<number>(0);

  if (type === 'chatly') {
    return (
      <div className="rounded-lg border-2 border-dashed border-[#A9C7B1]/45 bg-[#102A22]/65 p-3">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="font-mono-code text-[10px] font-bold tracking-widest text-[#A9C7B1] uppercase">
            Conceptual Architecture · Real-Time Flow
          </span>
          <span className="font-note text-xs text-[#EFD17C]">
            Conceptual representation
          </span>
        </div>

        <svg
          viewBox="0 0 680 125"
          className="h-24 w-full max-w-2xl overflow-visible"
          role="img"
          aria-label="Chatly conceptual architecture showing WebRTC audio between Client A and Client B, and Socket.IO messaging to MongoDB"
        >
          <rect x="16" y="8" width="130" height="34" rx="6" fill="#193F32" stroke="#9DC8DF" strokeWidth="2" />
          <text x="81" y="29" textAnchor="middle" fill="#F5F0DF" fontSize="12" fontFamily="JetBrains Mono, monospace">
            Client A
          </text>

          <line x1="152" y1="25" x2="255" y2="25" stroke="#EFD17C" strokeWidth="2.5" className="animate-packet-flow" />

          <rect x="260" y="8" width="160" height="34" rx="6" fill="#193F32" stroke="#EFD17C" strokeWidth="2" strokeDasharray="5 3" />
          <text x="340" y="29" textAnchor="middle" fill="#EFD17C" fontSize="12" fontFamily="JetBrains Mono, monospace">
            WebRTC Audio
          </text>

          <line x1="426" y1="25" x2="529" y2="25" stroke="#EFD17C" strokeWidth="2.5" className="animate-packet-flow" />

          <rect x="534" y="8" width="130" height="34" rx="6" fill="#193F32" stroke="#9DC8DF" strokeWidth="2" />
          <text x="599" y="29" textAnchor="middle" fill="#F5F0DF" fontSize="12" fontFamily="JetBrains Mono, monospace">
            Client B
          </text>

          <rect x="16" y="76" width="130" height="34" rx="6" fill="#193F32" stroke="#A9C7B1" strokeWidth="2" />
          <text x="81" y="97" textAnchor="middle" fill="#F5F0DF" fontSize="12" fontFamily="JetBrains Mono, monospace">
            Clients
          </text>

          <line x1="152" y1="93" x2="255" y2="93" stroke="#A9C7B1" strokeWidth="2.5" className="animate-packet-flow" />

          <rect x="260" y="76" width="160" height="34" rx="6" fill="#193F32" stroke="#EFD17C" strokeWidth="2" />
          <text x="340" y="97" textAnchor="middle" fill="#EFD17C" fontSize="12" fontFamily="JetBrains Mono, monospace">
            Socket.IO Server
          </text>

          <line x1="426" y1="93" x2="529" y2="93" stroke="#A9C7B1" strokeWidth="2.5" className="animate-packet-flow" />

          <rect x="534" y="76" width="130" height="34" rx="6" fill="#193F32" stroke="#E5A0A5" strokeWidth="2" />
          <text x="599" y="97" textAnchor="middle" fill="#F5F0DF" fontSize="12" fontFamily="JetBrains Mono, monospace">
            MongoDB
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-lg border-2 border-dashed border-[#A9C7B1]/45 bg-[#102A22]/65 p-2.5">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code text-[10px] font-bold tracking-widest text-[#A9C7B1] uppercase">
          Conceptual Architecture · Click any stage
        </span>
        <span className="font-note text-xs text-[#EFD17C]">
          Conceptual representation based on resume
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {stages.map((stage, idx) => {
          const isSelected = selectedStage === idx;
          return (
            <React.Fragment key={stage.label}>
              <button
                type="button"
                onClick={() => setSelectedStage(idx)}
                aria-pressed={isSelected}
                className={`rounded-md border-2 px-2.5 py-1 font-mono-code text-[11px] font-bold transition ${
                  isSelected
                    ? 'border-[#EFD17C] bg-[#EFD17C] text-[#102A22]'
                    : 'border-[#A9C7B1]/40 bg-[#193F32] text-[#F5F0DF] hover:border-[#EFD17C]'
                }`}
              >
                {stage.label}
              </button>
              {idx < stages.length - 1 && (
                <span aria-hidden="true" className="font-chalk text-lg font-bold text-[#EFD17C]">
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {stages[selectedStage] && (
        <p className="font-note mt-1.5 border-t border-dashed border-[#A9C7B1]/20 pt-1 text-xs text-[#EFD17C] sm:text-sm">
          Stage 0{selectedStage + 1}: {stages[selectedStage].detail}
        </p>
      )}
    </div>
  );
};
