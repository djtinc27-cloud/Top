import { STUDY_ROADMAP, UI_COPY } from '@/src/data/topexData';
import {
  LanguagesCubesSvg,
  ProgrammingLaptopSvg,
  StepsFlagSvg,
} from '@/src/components/TopexArtwork';
import type { Language } from '@/src/types';

interface RoadmapSectionProps {
  language: Language;
}

export function RoadmapSection({ language }: RoadmapSectionProps) {
  const copy = UI_COPY[language].roadmap;

  const renderArt = (idx: number) => {
    if (idx === 0) return <LanguagesCubesSvg />;
    if (idx === 1) return <ProgrammingLaptopSvg />;
    if (idx === 2) return <StepsFlagSvg />;
    return null;
  };

  return (
    <section id="route" className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="max-w-2xl">
          <h2 className="type-title-1 text-[#1D1D1F]">
            {copy.title}
          </h2>
          <p className="type-body mt-2 text-[#515158] sm:mt-3">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {STUDY_ROADMAP.map((item, idx) => {
            const art = renderArt(idx);
            return (
              <article
                key={item.step}
                className="grid grid-cols-1 items-center gap-4 rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05] lg:grid-cols-12 lg:gap-8"
              >
                <div className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-1">
                  <span className="font-mono-num text-[24px] font-semibold leading-none tracking-[-0.02em] text-[#0071E3] sm:text-[28px]">
                    {item.step}
                  </span>
                  <span className="type-caption font-medium text-[#6E6E73]">
                    {item.period[language]}
                  </span>
                </div>

                <div className={art ? 'lg:col-span-6' : 'lg:col-span-9'}>
                  <h3 className="type-title-2 text-[#1D1D1F]">
                    {item.title[language]}
                  </h3>
                  <p className="type-body mt-2 text-[#515158]">
                    {item.detail[language]}
                  </p>
                </div>

                {art && (
                  <div className="flex justify-center lg:col-span-3 lg:justify-end">
                    <div className="w-32 sm:w-40">{art}</div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
