import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAMPUS_GALLERY, UI_COPY } from '@/src/data/topexData';
import type { GalleryCategory, GalleryPhoto, Language } from '@/src/types';

interface PhotoAlbumSectionProps {
  language: Language;
}

export function PhotoAlbumSection({ language }: PhotoAlbumSectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [useFallback, setUseFallback] = useState<Record<string, boolean>>({});
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[language].gallery;

  const filtered =
    filter === 'all'
      ? CAMPUS_GALLERY
      : CAMPUS_GALLERY.filter((item) => item.category === filter);

  const tabs: Array<{ id: GalleryCategory; label: string }> = [
    { id: 'all', label: copy.filters.all },
    { id: 'campuses', label: copy.filters.campuses },
    { id: 'classes-labs', label: copy.filters['classes-labs'] },
    { id: 'dorm-events', label: copy.filters['dorm-events'] },
  ];

  const getPhotoSrc = (photo: GalleryPhoto) =>
    useFallback[photo.id] && photo.fallbackUrl ? photo.fallbackUrl : photo.imageUrl;

  const handlePhotoError = (photo: GalleryPhoto) => {
    if (!useFallback[photo.id] && photo.fallbackUrl) {
      setUseFallback((prev) => ({ ...prev, [photo.id]: true }));
    } else {
      setFailedIds((prev) => ({ ...prev, [photo.id]: true }));
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  // Dynamic grid math so EVERY row is 100% filled with ZERO orphan empty slots:
  // - 'all' (10 items): 4-col grid -> items 0 & 1 span 2 cols (row 1 = 4/4), items 2..9 fill rows 2 & 3 (4/4 each).
  //   On tablet (sm: 2-col): 10 items = 5 full rows of 2.
  // - 3 items ('campuses' / 'dorm-events'): 3-col grid on md/lg = 1 full row of 3.
  // - 4 items ('classes-labs'): 2-col on sm, 4-col on lg = 1 or 2 completely full rows.
  const gridClass =
    filter === 'all'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : filtered.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : filtered.length === 3
      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="gallery" className="border-b border-slate-200 bg-[#F7F8FA] py-14 sm:py-16 lg:py-20">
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
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIdx(null);
                }}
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

        {/* Perfectly filled uniform-height responsive photo grid */}
        <div className={`mt-8 grid gap-4 lg:mt-10 ${gridClass}`}>
          {filtered.map((photo, idx) => {
            const isHeroWide = filter === 'all' && (idx === 0 || idx === 1);
            const failed = Boolean(failedIds[photo.id]);
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-[#1D4ED8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isHeroWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-slate-100 ${
                    isHeroWide ? 'aspect-[16/10] lg:aspect-[16/8]' : 'aspect-[16/10]'
                  }`}
                >
                  {!failed ? (
                    <img
                      src={getPhotoSrc(photo)}
                      alt={photo.title[language]}
                      referrerPolicy="no-referrer"
                      onError={() => handlePhotoError(photo)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-slate-200 px-4 text-center text-xs text-slate-600">
                      {photo.title[language]}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                    <span className="font-mono-num text-[#1D4ED8]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{photo.location[language]}</span>
                  </div>
                  <h3 className="font-display mt-1 text-sm font-bold leading-snug text-slate-950">
                    {photo.title[language]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {photo.caption[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[language]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-slate-400">
                  {activePhoto.location[language]} · {lightboxIdx + 1} / {filtered.length}
                </p>
                <h3 className="font-display truncate text-base font-bold">
                  {activePhoto.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black p-2 sm:p-4">
              <img
                src={getPhotoSrc(activePhoto)}
                alt={activePhoto.title[language]}
                referrerPolicy="no-referrer"
                onError={() => handlePhotoError(activePhoto)}
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/80 text-white hover:bg-slate-800"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                aria-label="Next"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/80 text-white hover:bg-slate-800"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-300">
              {activePhoto.caption[language]}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
