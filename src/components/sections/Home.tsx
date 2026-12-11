import React from 'react';
import { ArrowRight, Download, ExternalLink, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { ChapterId } from '../../utils/chapters';
import { ChalkButton } from '../ui/ChalkButton';

interface HomeProps {
  onNavigate: (chapter: ChapterId) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { brand, hero, socialLinks } = PORTFOLIO_DATA;
  const resolvedSocials = Object.values(socialLinks).filter((s) => Boolean(s.url));

  return (
    <section
      aria-labelledby="hero-heading"
      className="animate-chalk-in flex flex-col justify-between gap-4 py-1"
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Hero Chalk Identity */}
        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#EFD17C] bg-[#102A22]/80 px-3.5 py-0.5 shadow-[2px_2px_0_#0B1D17]">
            <span className="h-2 w-2 rounded-full bg-[#EFD17C]" aria-hidden="true" />
            <span className="font-note text-base text-[#EFD17C]">
              {hero.lessonAnnotation}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="font-chalk chalk-glow text-5xl leading-[0.92] font-bold tracking-tight text-[#F5F0DF] sm:text-6xl lg:text-[68px]"
          >
            {hero.greeting}{' '}
            <span className="chalk-glow-yellow text-[#EFD17C]">
              {hero.name}
            </span>
            <span className="text-[#F5F0DF]">.</span>
          </h1>

          <p className="font-mono-code mt-3 text-xs font-semibold tracking-wider text-[#A9C7B1] uppercase sm:text-sm">
            {brand.role}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F5F0DF]/90 sm:text-base">
            {hero.supportingText}
          </p>

          {/* Cartoon Primary Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3.5">
            <ChalkButton
              variant="primary"
              onClick={() => onNavigate('projects')}
            >
              <span>Explore My Work</span>
              <ArrowRight size={16} />
            </ChalkButton>

            <a
              href={brand.resumePath}
              download="Rohit_Chintalapudi_Resume.pdf"
              className="cartoon-btn inline-flex items-center gap-2 border-[#F5F0DF] bg-[#102A22]/75 px-4 py-2 text-xs font-bold text-[#F5F0DF] hover:border-[#EFD17C] hover:text-[#EFD17C] sm:text-sm"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>

          {resolvedSocials.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {resolvedSocials.map((link) => (
                <a
                  key={link.label}
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#EFD17C] hover:underline"
                >
                  <span>{link.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}

          {/* Cartoon Chalk Equations */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
            <p className="font-chalk -rotate-1 text-2xl text-[#A9C7B1]">
              Curiosity + Code ={' '}
              <span className="text-[#EFD17C]">Creation</span>
            </p>
            <p className="font-mono-code text-[11px] text-[#F5F0DF]/65">
              Problem → Design → Build → Improve
            </p>
          </div>
        </div>

        {/* Right: Cartoon Chalkboard Doodle + Mini Report Card */}
        <aside className="lg:col-span-5">
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="font-note -rotate-2 text-lg text-[#EFD17C]">
              Quick chalk notes ↘
            </span>
            {/* Cute Cartoon Chalk Mascot / Laptop Doodle */}
            <svg
              width="64"
              height="44"
              viewBox="0 0 64 44"
              aria-hidden="true"
              className="rotate-3 opacity-90"
            >
              <rect
                x="10"
                y="6"
                width="44"
                height="26"
                rx="4"
                fill="#102A22"
                stroke="#EFD17C"
                strokeWidth="2.2"
              />
              <path
                d="M18 16 L24 20 L18 24 M28 24 L36 24"
                fill="none"
                stroke="#F5F0DF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 34 L60 34 L56 40 L8 40 Z"
                fill="#795137"
                stroke="#EFD17C"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          <div className="cartoon-chalk-box-yellow relative p-4 sm:p-5 md:rotate-[1deg]">
            <div className="mb-2.5 flex items-center justify-between border-b-2 border-dashed border-[#A9C7B1]/30 pb-2">
              <span className="font-mono-code text-[11px] font-bold tracking-[0.16em] text-[#A9C7B1] uppercase">
                Mini Report Card
              </span>
              <span className="font-chalk text-xl font-bold text-[#EFD17C]">
                2024–2028
              </span>
            </div>

            <dl className="divide-y divide-dashed divide-[#A9C7B1]/25">
              {hero.miniReport.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-3 py-2"
                >
                  <dt className="text-xs font-medium text-[#F5F0DF]/85 sm:text-sm">
                    {item.label}
                  </dt>
                  <dd className="font-chalk shrink-0 text-3xl font-bold text-[#F5F0DF]">
                    {item.value}
                    {item.unit && (
                      <span className="text-base text-[#EFD17C]"> {item.unit}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-2.5 flex items-center gap-2 border-t-2 border-dashed border-[#A9C7B1]/30 pt-2 text-[#EFD17C]">
              <Award size={16} className="shrink-0" />
              <span className="font-note text-base font-bold">
                {hero.awardHighlight}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
