import React, { useState } from 'react';
import { ExternalLink, FlaskConical } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';
import { ChalkDiagram } from '../ui/ChalkDiagram';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);

  const exp = projects.find((p) => p.id === selectedId) ?? projects[0];
  const resolvedLinks = Object.entries(exp.links).filter(([, url]) => Boolean(url));

  return (
    <section aria-labelledby="projects-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="04"
        title="The Project Laboratory"
        annotation="Select an experiment on the board"
      />

      {/* Experiment Switcher Tabs (prevents vertical overflow & scrolling) */}
      <div
        role="tablist"
        aria-label="Project experiments"
        className="mb-2.5 flex flex-wrap gap-2"
      >
        {projects.map((p) => {
          const isActive = p.id === exp.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(p.id)}
              className={`cartoon-btn inline-flex items-center gap-2 px-3 py-1 text-left ${
                isActive
                  ? 'border-[#102A22] bg-[#EFD17C] text-[#102A22]'
                  : 'border-[#A9C7B1]/60 bg-[#102A22]/80 text-[#F5F0DF] hover:border-[#EFD17C]'
              }`}
            >
              <FlaskConical size={13} />
              <span className="font-mono-code text-[10px] font-bold">
                EXP.{p.number}
              </span>
              <span className="font-chalk text-lg font-bold leading-none sm:text-xl">
                {p.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Experiment Board Sheet */}
      <article className="cartoon-chalk-box-yellow space-y-2.5 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#A9C7B1]/25 pb-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-chalk text-2xl font-bold text-[#F5F0DF] sm:text-3xl">
              {exp.title}{' '}
              <span className="font-note text-base font-normal text-[#A9C7B1]">
                — {exp.subtitle}
              </span>
            </h3>

            {resolvedLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                {resolvedLinks.map(([key, url]) => (
                  <a
                    key={key}
                    href={url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`cartoon-btn inline-flex items-center gap-1.5 px-4 py-1.5 font-mono-code text-xs font-bold sm:text-sm ${
                      key === 'live'
                        ? 'border-[#102A22] bg-[#EFD17C] text-[#102A22] hover:bg-[#f7df99]'
                        : 'border-[#EFD17C] bg-[#193F32] text-[#EFD17C] hover:bg-[#EFD17C] hover:text-[#102A22]'
                    }`}
                  >
                    <span className="capitalize">{key}</span>
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
          {exp.impact && (
            <span className="rounded-full border-2 border-[#EFD17C] bg-[#EFD17C]/15 px-3 py-0.5 font-mono-code text-[10px] font-bold text-[#EFD17C]">
              {exp.impact.split('·')[0].trim()}
            </span>
          )}
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <h4 className="font-mono-code text-[10px] font-bold tracking-widest text-[#E5A0A5] uppercase">
              Problem Statement
            </h4>
            <p className="mt-0.5 text-xs leading-snug text-[#F5F0DF]/90">
              {exp.problem}
            </p>
          </div>
          <div>
            <h4 className="font-mono-code text-[10px] font-bold tracking-widest text-[#A9C7B1] uppercase">
              Engineering Solution
            </h4>
            <p className="mt-0.5 text-xs leading-snug text-[#F5F0DF]/90">
              {exp.solution}
            </p>
          </div>
        </div>

        {/* Conceptual Chalkboard Architecture Diagram */}
        <ChalkDiagram type={exp.diagramType} stages={exp.architectureStages} />

        {/* Contributions & Stack */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-mono-code text-[10px] font-bold tracking-widest text-[#EFD17C] uppercase">
              Key Contributions
            </h4>
            <ul className="mt-1.5 space-y-1 text-xs text-[#F5F0DF]/90">
              {exp.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-chalk text-base leading-none text-[#EFD17C]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 lg:col-span-5">
            <h4 className="font-mono-code text-[10px] font-bold tracking-widest text-[#A9C7B1] uppercase">
              Tech Stack
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {exp.technologies.map((tech) => (
                <li
                  key={tech}
                  className="font-mono-code rounded border border-[#A9C7B1]/45 bg-[#193F32] px-2 py-0.5 text-[10px] font-semibold text-[#F5F0DF]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
};
