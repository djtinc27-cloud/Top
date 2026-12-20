import { ArrowUpRight, Award, Globe2, GraduationCap } from 'lucide-react';
import { OUTCOMES_PATHWAYS, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface OutcomesSectionProps {
  language: Language;
}

const PATHWAY_ICONS = [GraduationCap, Award, Globe2];

export function OutcomesSection({ language }: OutcomesSectionProps) {
  const copy = UI_COPY[language].outcomes;

  return (
    <section className="border-b border-slate-800 bg-[#0F172A] py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {copy.subtitle}
            </p>
          </div>
          <a
            href="#apply"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-blue-400 hover:bg-slate-800 md:self-auto"
          >
            <span>
              {language === 'uz'
                ? 'Yo‘nalishni tanlash'
                : language === 'de'
                ? 'Beratung anfragen'
                : 'Обсудить траекторию'}
            </span>
            <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
          {OUTCOMES_PATHWAYS.map((pathway, idx) => {
            const Icon = PATHWAY_ICONS[idx % PATHWAY_ICONS.length];
            const isHighlighted = idx === 2;
            return (
              <article
                key={pathway.id}
                className={`group flex flex-col justify-between rounded-xl border p-6 transition-colors duration-200 sm:p-7 ${
                  isHighlighted
                    ? 'border-blue-500/60 bg-gradient-to-b from-[#1E3A8A]/45 to-slate-900'
                    : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-num text-xs font-semibold tracking-wide text-blue-400">
                      {pathway.badge[language]}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                        isHighlighted
                          ? 'border-blue-400/40 bg-blue-500/20 text-blue-300'
                          : 'border-slate-700 bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold leading-snug text-white sm:text-xl">
                    {pathway.title[language]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {pathway.description[language]}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-xs font-medium text-slate-100 sm:text-sm">
                  {pathway.highlights.map((hl) => (
                    <li key={hl[language]} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-blue-400" aria-hidden="true">
                        →
                      </span>
                      <span>{hl[language]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
