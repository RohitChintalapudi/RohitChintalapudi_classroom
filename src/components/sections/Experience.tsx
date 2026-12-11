import React, { useState } from 'react';
import { Award, Briefcase, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';

export const Experience: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;
  const [selectedId, setSelectedId] = useState<string>(experience[0].id);

  const activeExp =
    experience.find((e) => e.id === selectedId) ?? experience[0];

  return (
    <section aria-labelledby="experience-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="05"
        title="Lessons from the Industry"
        annotation="3 internships · Select a chapter stop"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Interactive Chronological Chalk Timeline Stops */}
        <div className="relative space-y-3 pl-6 lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-0.5 border-l-2 border-dashed border-[#EFD17C]/65"
          />

          {experience.map((exp) => {
            const isSelected = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                aria-pressed={isSelected}
                className={`cartoon-btn relative block w-full p-3.5 text-left ${
                  isSelected
                    ? 'border-[#EFD17C] bg-[#EFD17C] text-[#102A22]'
                    : 'border-[#A9C7B1]/50 bg-[#102A22]/85 text-[#F5F0DF] hover:border-[#EFD17C]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-5 -left-[22px] h-3.5 w-3.5 rounded-full border-2 ${
                    isSelected
                      ? 'border-[#102A22] bg-[#EFD17C]'
                      : 'border-[#EFD17C] bg-[#193F32]'
                  }`}
                />

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-code text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#193F32]' : 'text-[#EFD17C]'
                    }`}
                  >
                    {exp.period}
                  </span>
                  {exp.badge && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono-code text-[9px] font-bold ${
                        isSelected
                          ? 'bg-[#102A22] text-[#EFD17C]'
                          : 'border border-[#EFD17C] text-[#EFD17C]'
                      }`}
                    >
                      <Award size={10} />
                      Best Intern
                    </span>
                  )}
                </div>

                <h3 className="font-chalk mt-0.5 text-2xl font-bold leading-tight">
                  {exp.company}
                </h3>
                <p
                  className={`text-xs font-semibold ${
                    isSelected ? 'text-[#285044]' : 'text-[#A9C7B1]'
                  }`}
                >
                  {exp.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Active Internship Chalkboard Detail Sheet */}
        <article className="cartoon-chalk-box-yellow flex flex-col justify-between p-3.5 sm:p-4 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-dashed border-[#A9C7B1]/25 pb-2">
              <div>
                <h3 className="font-chalk text-2xl font-bold text-[#F5F0DF] sm:text-[26px]">
                  {activeExp.company}
                </h3>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFD17C]">
                  <Briefcase size={13} />
                  <span>{activeExp.role}</span>
                </p>
              </div>
              <div className="text-right font-mono-code text-[11px]">
                <span className="block font-bold text-[#F5F0DF]">
                  {activeExp.period}
                </span>
                <span className="inline-flex items-center gap-1 text-[#A9C7B1]">
                  <MapPin size={11} />
                  {activeExp.location}
                </span>
              </div>
            </div>

            {activeExp.badge && (
              <div className="mt-2 inline-flex items-center gap-2 rounded-md border-2 border-[#EFD17C] bg-[#EFD17C]/15 px-2.5 py-0.5 font-note text-sm font-bold text-[#EFD17C]">
                <Award size={14} />
                <span>Recognition: {activeExp.badge}</span>
              </div>
            )}

            <ul className="mt-2 space-y-1 text-xs leading-snug text-[#F5F0DF]/90">
              {activeExp.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-chalk text-base leading-none text-[#EFD17C]">
                    –
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-2.5 flex flex-wrap gap-1.5 border-t-2 border-dashed border-[#A9C7B1]/20 pt-2">
            {activeExp.stack.map((tech) => (
              <li
                key={tech}
                className="font-mono-code rounded border border-[#A9C7B1]/45 bg-[#193F32] px-2.5 py-0.5 text-[11px] font-semibold text-[#F5F0DF]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
