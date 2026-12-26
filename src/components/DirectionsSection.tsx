import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DIRECTIONS, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { DirectionCategory, Language } from '@/src/types';

interface DirectionsSectionProps {
  language: Language;
  onSelectDirection: (directionId: string) => void;
}

export function DirectionsSection({ language, onSelectDirection }: DirectionsSectionProps) {
  const [filter, setFilter] = useState<DirectionCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[language].directions;

  const filtered =
    filter === 'all' ? DIRECTIONS : DIRECTIONS.filter((d) => d.category === filter);

  const filterTabs: Array<{ id: DirectionCategory; label: string }> = [
    { id: 'all', label: copy.filters.all },
    { id: 'it-design', label: copy.filters['it-design'] },
    { id: 'business-hospitality', label: copy.filters['business-hospitality'] },
    { id: 'lab-bio', label: copy.filters['lab-bio'] },
  ];

  const handleApplyClick = (directionId: string) => {
    onSelectDirection(directionId);
    const el = document.getElementById('apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateToRoute('/apply', language);
    }
  };

  return (
    <section id="directions" className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="type-title-1 text-[#1D1D1F]">
              {copy.title}
            </h2>
            <p className="type-body mt-2 text-[#515158] sm:mt-3">
              {copy.subtitle}
            </p>
          </div>

          {/* Segmented Control (horizontally scrollable on small phones) */}
          <div className="no-scrollbar -mx-4 flex overflow-x-auto px-4 lg:mx-0 lg:px-0">
            <div
              role="tablist"
              aria-label={copy.title}
              className="inline-flex shrink-0 items-center gap-1 rounded-[12px] bg-[#ECEEF2] p-1"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`btn-press min-h-[36px] shrink-0 whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      active
                        ? 'bg-white text-[#1D1D1F] shadow-sm'
                        : 'text-[#515158] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filtered.map((dir) => {
            const showImage = Boolean(dir.image) && !failedImages[dir.id];
            return (
              <article
                key={dir.id}
                className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-[16px] bg-white ring-1 ring-black/[0.05]"
              >
                {showImage ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEEF2]">
                    <img
                      src={dir.image}
                      alt={dir.title[language]}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [dir.id]: true }))}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/7] items-end justify-between border-b border-black/[0.06] bg-[#EFF6FF]/60 p-6">
                    <span className="font-display tabular-nums text-[28px] font-semibold leading-none text-[#0071E3]">
                      {dir.code}
                    </span>
                    <span className="type-caption font-medium text-[#515158]">
                      {dir.duration[language]}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                      <span className="font-mono-num font-semibold text-[#0071E3]">{dir.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dir.duration[language]}</span>
                    </div>
                    <h3 className="type-headline mt-2 text-[#1D1D1F]">
                      <a
                        href={buildHref(`/programs/${dir.slug}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/programs/${dir.slug}`, language);
                        }}
                        className="transition-colors hover:text-[#0071E3]"
                      >
                        {dir.title[language]}
                      </a>
                    </h3>
                    <p className="type-callout mt-2 text-[#515158]">
                      {dir.summary[language]}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-black/[0.06] pt-4">
                    <p className="type-caption text-[#6E6E73]">
                      {dir.outcome[language]}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleApplyClick(dir.id)}
                        className="btn-press inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[#0071E3] px-3 text-[13px] font-medium text-white hover:bg-[#0062C4]"
                      >
                        <span className="truncate">{copy.applyBtn}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      </button>

                      <a
                        href={buildHref(`/programs/${dir.slug}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/programs/${dir.slug}`, language);
                        }}
                        className="btn-press inline-flex h-11 items-center justify-center rounded-[10px] bg-[#F5F5F7] px-3 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
                      >
                        <span className="truncate">{copy.detailsBtn}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
