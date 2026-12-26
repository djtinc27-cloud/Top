import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BRANCHES, BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { CampusPanoramaSvg } from '@/src/components/TopexArtwork';
import type { Language } from '@/src/types';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const [activeCampus, setActiveCampus] = useState(0);
  const copy = UI_COPY[language].hero;
  const branchCards = BRANCHES.slice(0, 4);

  return (
    <section id="top" className="bg-white">
      <div className="topex-container pb-8 pt-8 sm:pb-12 sm:pt-12 lg:pb-14 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="type-caption font-medium text-[#0071E3]">
            {language === 'uz'
              ? 'Toshkent · 4 ta filial · Davlat diplomi'
              : language === 'de'
              ? 'Taschkent · 4 Standorte · Staatliches Diplom'
              : 'Ташкент · 4 филиала · Государственный диплом'}
          </p>

          <h1 className="type-large-title mt-3 text-[#1D1D1F]">
            {copy.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.55] text-[#515158] sm:text-[17px]">
            {copy.subtitle}
          </p>

          {/* Strictly 2 buttons in hero — Apply + Call (no raw phone number, no AI button) */}
          <div className="mt-6 flex flex-col items-stretch justify-center gap-2 sm:mt-8 sm:flex-row sm:items-center sm:gap-3">
            <a
              href="#apply"
              className="btn-press inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-[#0071E3] px-6 text-[15px] font-medium text-white hover:bg-[#0062C4]"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
              className="btn-press inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-[#F5F5F7] px-6 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
            >
              <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.callCta}</span>
            </a>
          </div>
        </div>

        {/* Clean 4-column hairline stat strip */}
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-black/[0.08] pt-6 sm:mt-12 sm:grid-cols-4 sm:gap-6 sm:pt-8">
          {copy.stats.map((stat) => (
            <li key={stat.label} className="text-center">
              <b className="font-display tabular-nums block text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
                {stat.value}
              </b>
              <span className="mt-1 block text-[12px] leading-snug text-[#6E6E73] sm:text-[13px]">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Calm architectural campus panorama + segmented selector */}
        <div className="mt-8 overflow-hidden rounded-[20px] bg-[#F5F5F7] p-4 ring-1 ring-black/[0.04] sm:mt-10 sm:p-6">
          <div className="mx-auto max-w-5xl">
            <CampusPanoramaSvg activeIndex={activeCampus} />
          </div>

          <div
            role="group"
            aria-label={language === 'uz' ? 'Filiallar' : language === 'de' ? 'Standorte' : 'Филиалы'}
            className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4"
          >
            {branchCards.map((branch, idx) => {
              const isSelected = activeCampus === idx;
              return (
                <button
                  key={branch.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCampus(idx)}
                  className={`btn-press min-h-[56px] rounded-[12px] px-3 py-2 text-left transition-colors sm:px-4 sm:py-3 ${
                    isSelected
                      ? 'bg-white text-[#1D1D1F] shadow-sm ring-1 ring-[#0071E3]/40'
                      : 'bg-white/60 text-[#515158] hover:bg-white hover:text-[#1D1D1F]'
                  }`}
                >
                  <span
                    className={`block truncate text-[13px] font-semibold leading-snug sm:text-[14px] ${
                      isSelected ? 'text-[#0071E3]' : 'text-[#1D1D1F]'
                    }`}
                  >
                    {branch.name[language]}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-[#6E6E73] sm:text-[12px]">
                    {branch.address}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
