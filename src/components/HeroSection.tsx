import { useState } from 'react';
import { ArrowRight, MessageSquare, PhoneCall } from 'lucide-react';
import { BRAND_INFO, CAMPUS_IMAGES, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface HeroSectionProps {
  language: Language;
  onOpenAiChat: () => void;
}

export function HeroSection({ language, onOpenAiChat }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = UI_COPY[language].hero;

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              {copy.kicker}
            </p>
            <h1 className="font-display text-balance mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[3.05rem]">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
              {copy.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#apply"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <PhoneCall className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span className="font-mono-num">{copy.callCta}</span>
              </a>

              <button
                type="button"
                onClick={onOpenAiChat}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <MessageSquare className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[380px]">
              {!imgFailed ? (
                <img
                  src={CAMPUS_IMAGES.hero}
                  alt={
                    language === 'uz'
                      ? 'Toshkentdagi Topex Texnikum kampusi'
                      : language === 'de'
                      ? 'Topex Texnikum Campus in Taschkent'
                      : 'Кампус Topex Texnikum в Ташкенте'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-8 text-center text-white">
                  <span className="font-display text-2xl font-bold">Topex Texnikum</span>
                  <span className="mt-2 text-sm text-slate-300">
                    Toshkent · Chilonzor · Sergeli · Yunusobod
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs font-medium text-slate-100">
                  {language === 'uz'
                    ? 'Chilonzor · Sergeli · Yunusobod · Germaniya texnikumi (Bog‘ishamol, 276)'
                    : language === 'de'
                    ? 'Chilonzor · Sergeli · Yunusabad · Deutsches Technikum (Bogishamol 276)'
                    : 'Чиланзар · Сергели · Юнусабад · Германский техникум (Богишамол, 276)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip below the hero split */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:mt-10 lg:grid-cols-4">
          {copy.stats.map((stat) => (
            <div key={stat.label} className="bg-white px-4 py-4 sm:px-5 sm:py-5">
              <div className="font-display tabular-nums text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {stat.value}
              </div>
              <p className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
