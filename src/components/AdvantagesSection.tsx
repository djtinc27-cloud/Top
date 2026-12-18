import { useState } from 'react';
import { FileCheck2, ArrowUpRight } from 'lucide-react';
import { CAMPUS_IMAGES, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface AdvantagesSectionProps {
  language: Language;
  onOpenLicenses: () => void;
}

export function AdvantagesSection({ language, onOpenLicenses }: AdvantagesSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = UI_COPY[language].advantages;

  return (
    <section id="advantages" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {copy.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLicenses}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <FileCheck2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>{copy.licenseBtn}</span>
          </button>
        </div>

        {/* Priority Highlight: German Technical Academy in Yunusabad (Bogishamol 276) */}
        <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] text-white lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-amber-400">
                {copy.germanBadge}
              </p>
              <h3 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {copy.germanTitle}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {copy.germanDesc}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <div className="text-xs text-slate-400">
                <span>THD Deggendorf</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>telc</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Klara Oppenheimer Schule</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>vhs</span>
              </div>
              <a
                href={buildHref('/german-texnikum', language)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/german-texnikum', language);
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <span>
                  {language === 'uz'
                    ? 'Yunusobodga topshirish'
                    : language === 'de'
                    ? 'Zum Deutschen Technikum'
                    : 'Подробнее о треке'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative h-56 bg-slate-800 sm:h-72 lg:col-span-5 lg:h-auto">
            {!imgFailed ? (
              <img
                src={CAMPUS_IMAGES.german}
                alt={copy.germanTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-400">
                Topex × German Technical College · Yunusabad
              </div>
            )}
          </div>
        </div>

        {/* Numbered 4-column proof grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <article
              key={item.num}
              className="flex flex-col rounded-xl border border-slate-200 bg-[#F7F8FA] p-6"
            >
              <span className="font-mono-num text-xs font-medium text-[#1D4ED8]">
                {item.num}.
              </span>
              <h3 className="font-display mt-3 text-base font-bold leading-snug text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
