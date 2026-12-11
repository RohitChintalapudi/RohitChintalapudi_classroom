import React from 'react';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';
import { PinnedNote } from '../ui/PinnedNote';

export const About: React.FC = () => {
  const { about } = PORTFOLIO_DATA;

  return (
    <section aria-labelledby="about-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="02"
        title="Meet the Developer"
        annotation="Curious by nature, engineer by practice"
      />

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left: Personal Introduction & Learning Journey */}
        <div className="space-y-3 lg:col-span-7">
          <p className="font-chalk text-3xl leading-tight text-[#F5F0DF]">
            Every system starts with a{' '}
            <span className="text-[#EFD17C]">good question</span>.
          </p>

          <div className="space-y-2.5 text-xs leading-relaxed text-[#F5F0DF]/90 sm:text-sm">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Handwritten Learning Journey */}
          <div className="cartoon-chalk-box mt-3 p-3.5 sm:p-4">
            <span className="font-mono-code block text-[10px] font-bold tracking-[0.18em] text-[#A9C7B1] uppercase">
              Handwritten Learning Journey
            </span>
            <ol className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
              {about.learningJourney.map((step, idx) => (
                <React.Fragment key={step}>
                  <li className="font-note rounded-md border-2 border-[#EFD17C]/60 bg-[#102A22] px-2.5 py-0.5 text-base text-[#F5F0DF] shadow-[2px_2px_0_#0B1D17]">
                    {step}
                  </li>
                  {idx < about.learningJourney.length - 1 && (
                    <li
                      aria-hidden="true"
                      className="font-chalk text-xl font-bold text-[#EFD17C]"
                    >
                      →
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </div>
        </div>

        {/* Right: Education as Pinned Notebook Sheets */}
        <div className="space-y-4 lg:col-span-5">
          {about.education.map((edu, index) => (
            <PinnedNote
              key={edu.institution}
              tilt={index % 2 === 0 ? 'right' : 'left'}
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#795137]/25 pb-1.5">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#795137] uppercase">
                  <GraduationCap size={13} />
                  Academic Record 0{index + 1}
                </span>
                <span className="font-mono-code text-[11px] font-bold text-[#193F32]">
                  {edu.period}
                </span>
              </div>

              <h3 className="font-chalk mt-1.5 text-2xl font-bold text-[#193F32] sm:text-3xl">
                {edu.institution}
              </h3>
              <p className="text-xs font-semibold text-[#285044] sm:text-sm">
                {edu.degree}
              </p>

              <div className="mt-2.5 flex items-baseline justify-between border-t border-[#795137]/20 pt-2">
                <span className="font-note text-sm text-[#5C3C27]">
                  {edu.note}
                </span>
                <span className="font-mono-code rounded border border-[#193F32] bg-[#193F32] px-2 py-0.5 text-[11px] font-bold text-[#EFD17C]">
                  {edu.scoreLabel}: {edu.scoreValue}
                </span>
              </div>
            </PinnedNote>
          ))}
        </div>
      </div>
    </section>
  );
};
