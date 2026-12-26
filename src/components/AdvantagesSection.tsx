import { useState } from 'react';
import { ArrowUpRight, FileCheck2 } from 'lucide-react';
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
    <section id="advantages" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="type-title-1 text-[#1D1D1F]">
              {copy.title}
            </h2>
            <p className="type-body mt-2 text-[#515158] sm:mt-3">
              {copy.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLicenses}
            className="btn-press inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-[10px] bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2] sm:self-auto"
          >
            <FileCheck2 className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.licenseBtn}</span>
          </button>
        </div>

        {/* Clean 4-column neutral proof cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <article
              key={item.num}
              className="card-lift flex flex-col justify-between rounded-[16px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04]"
            >
              <span className="font-mono-num text-[13px] font-semibold text-[#0071E3]">
                {item.num}
              </span>
              <div className="mt-6">
                <h3 className="type-headline text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="type-callout mt-2 text-[#515158]">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Priority Highlight: German Technical Academy in Yunusabad */}
        <div className="mt-6 grid grid-cols-1 items-stretch overflow-hidden rounded-[20px] bg-[#F5F5F7] ring-1 ring-black/[0.05] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="type-caption font-medium text-[#0071E3]">
                {copy.germanBadge}
              </p>
              <h3 className="type-title-2 mt-2 text-[#1D1D1F]">
                {copy.germanTitle}
              </h3>
              <p className="type-body mt-3 max-w-xl text-[#515158]">
                {copy.germanDesc}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-4">
              <div className="type-footnote text-[#6E6E73]">
                <span>THD Deggendorf</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>telc</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Klara Oppenheimer Schule</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>vhs</span>
              </div>
              <a
                href={buildHref('/german-texnikum', language)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/german-texnikum', language);
                }}
                className="btn-press inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-[#0071E3] px-5 text-[14px] font-medium text-white hover:bg-[#0062C4]"
              >
                <span>
                  {language === 'uz'
                    ? 'Germaniya texnikumi'
                    : language === 'de'
                    ? 'Zum Deutschen Technikum'
                    : 'Подробнее о треке'}
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/10] bg-[#ECEEF2] lg:col-span-5 lg:aspect-auto lg:h-full">
            {!imgFailed ? (
              <img
                src={CAMPUS_IMAGES.german}
                alt={copy.germanTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-[14px] text-[#515158]">
                Topex × German Technical College · Yunusabad
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
