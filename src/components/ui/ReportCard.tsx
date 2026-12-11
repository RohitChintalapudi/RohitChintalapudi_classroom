import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { PinnedNote } from './PinnedNote';

export const ReportCard: React.FC = () => {
  const { brand, reportCardMetrics } = PORTFOLIO_DATA;

  return (
    <PinnedNote tilt="left">
      <div className="border-b-2 border-[#193F32]/25 pb-2">
        <span className="font-mono-code block text-[10px] tracking-[0.2em] text-[#795137] uppercase">
          Official Academic &amp; Engineering Record
        </span>
        <h3 className="font-chalk mt-0.5 text-2xl font-bold text-[#193F32] sm:text-3xl">
          {brand.owner}
        </h3>
      </div>

      <dl className="divide-y divide-[#795137]/20">
        {reportCardMetrics.map((metric) => (
          <div
            key={metric.label}
            className="flex items-baseline justify-between gap-4 py-1.5"
          >
            <dt className="text-xs font-medium text-[#285044] sm:text-sm">
              {metric.label}
            </dt>
            <dd className="font-chalk text-xl font-bold text-[#193F32] sm:text-2xl">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-2.5 flex items-center justify-between pt-1">
        <span className="font-note text-base text-[#5C3C27]">
          Verified · SRM University AP
        </span>
        <span className="font-chalk -rotate-6 rounded border-2 border-[#795137]/70 px-2.5 py-0.5 text-lg font-bold text-[#795137]">
          HONORS ✓
        </span>
      </div>
    </PinnedNote>
  );
};
