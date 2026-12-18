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
    <section id="directions" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  filter === tab.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dir) => {
            const showImage = Boolean(dir.image) && !failedImages[dir.id];
            return (
              <article
                key={dir.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 ${
                  showImage && filter === 'all' && dir.code === '01' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {showImage && (
                  <div className="h-48 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={dir.image}
                      alt={dir.title[language]}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [dir.id]: true }))}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-num font-medium text-[#1D4ED8]">{dir.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dir.duration[language]}</span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold leading-snug text-slate-950">
                      <a
                        href={buildHref(`/programs/${dir.slug}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/programs/${dir.slug}`, language);
                        }}
                        className="hover:text-[#1D4ED8]"
                      >
                        {dir.title[language]}
                      </a>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {dir.summary[language]}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-xs font-medium text-slate-700">
                      {dir.outcome[language]}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleApplyClick(dir.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
                      >
                        <span>{copy.applyBtn}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <a
                        href={buildHref(`/programs/${dir.slug}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/programs/${dir.slug}`, language);
                        }}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-950"
                      >
                        {copy.detailsBtn} →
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
