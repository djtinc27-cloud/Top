import { OUTCOMES_PATHWAYS, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface OutcomesSectionProps {
  language: Language;
}

export function OutcomesSection({ language }: OutcomesSectionProps) {
  const copy = UI_COPY[language].outcomes;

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

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OUTCOMES_PATHWAYS.map((pathway) => (
            <article
              key={pathway.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F7F8FA] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  {pathway.badge[language]}
                </p>
                <h3 className="font-display mt-2 text-lg font-bold leading-snug text-slate-950">
                  {pathway.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pathway.description[language]}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-slate-800">
                {pathway.highlights.map((hl) => (
                  <li key={hl[language]} className="flex items-start gap-2">
                    <span className="text-[#1D4ED8]" aria-hidden="true">→</span>
                    <span>{hl[language]}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
