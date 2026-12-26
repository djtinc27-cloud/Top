import { ArrowRight, Award, Globe2, GraduationCap } from 'lucide-react';
import { IconFrame } from '@/src/components/SocialIcons';
import { OUTCOMES_PATHWAYS, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface OutcomesSectionProps {
  language: Language;
}

const PATHWAY_ICONS = [GraduationCap, Award, Globe2];

export function OutcomesSection({ language }: OutcomesSectionProps) {
  const copy = UI_COPY[language].outcomes;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="type-title-1 text-[#1D1D1F]">
              {copy.title}
            </h2>
            <p className="type-body mt-2 text-[#515158] sm:mt-3">
              {copy.subtitle}
            </p>
          </div>
          <a
            href="#apply"
            className="btn-press inline-flex h-11 shrink-0 items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-[10px] bg-[#0071E3] px-5 text-[14px] font-medium text-white hover:bg-[#0062C4] md:self-auto"
          >
            <span>
              {language === 'uz'
                ? 'Yo‘nalishni tanlash'
                : language === 'de'
                ? 'Beratung anfragen'
                : 'Обсудить траекторию'}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div className="mobile-rail mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {OUTCOMES_PATHWAYS.map((pathway, idx) => {
            const Icon = PATHWAY_ICONS[idx % PATHWAY_ICONS.length];
            const isHighlighted = idx === 2;

            return (
              <article
                key={pathway.id}
                className={`card-lift flex h-full flex-col justify-between rounded-[16px] p-6 ring-1 ${
                  isHighlighted
                    ? 'bg-[#EFF6FF] ring-[#0071E3]/20'
                    : 'bg-[#F5F5F7] ring-black/[0.04]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-num text-[12px] font-semibold text-[#0071E3]">
                      {pathway.badge[language]}
                    </span>
                    <IconFrame tone={isHighlighted ? 'neutral' : 'accent'} size="md">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </IconFrame>
                  </div>

                  <h3 className="type-title-2 mt-4 text-[#1D1D1F]">
                    {pathway.title[language]}
                  </h3>
                  <p className="type-callout mt-2 text-[#515158]">
                    {pathway.description[language]}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-black/[0.08] pt-4 text-[13px] font-medium text-[#1D1D1F]">
                  {pathway.highlights.map((hl) => (
                    <li key={hl[language]} className="flex items-start gap-2">
                      <ArrowRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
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
