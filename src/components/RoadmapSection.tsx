import { STUDY_ROADMAP, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface RoadmapSectionProps {
  language: Language;
}

export function RoadmapSection({ language }: RoadmapSectionProps) {
  const copy = UI_COPY[language].roadmap;

  return (
    <section className="border-b border-slate-200 bg-white py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {STUDY_ROADMAP.map((item) => (
            <div key={item.step} className="flex flex-col justify-between bg-white p-6">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono-num font-bold text-[#1D4ED8]">{item.step}</span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="font-medium text-slate-500">{item.period[language]}</span>
                </div>
                <h3 className="font-display mt-3 text-base font-bold leading-snug text-slate-950">
                  {item.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.detail[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
