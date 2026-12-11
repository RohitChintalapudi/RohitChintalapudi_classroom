import React from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';
import { ReportCard } from '../ui/ReportCard';

export const Achievements: React.FC = () => {
  const { achievements } = PORTFOLIO_DATA;

  return (
    <section aria-labelledby="achievements-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="06"
        title="The Report Card"
        annotation="Milestones, honors, & competitive programming"
      />

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ReportCard />
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="cartoon-chalk-box flex flex-col justify-between p-4 transition hover:border-[#EFD17C]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono-code inline-flex items-center gap-1 rounded border-2 border-[#EFD17C] bg-[#EFD17C]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#EFD17C]">
                    <Star size={10} />
                    {item.stamp}
                  </span>
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#A9C7B1]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-chalk mt-2 text-2xl font-bold text-[#F5F0DF]">
                  {item.title}
                </h3>
                <p className="font-note text-sm font-bold text-[#EFD17C]">
                  {item.subtitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F0DF]/88">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
