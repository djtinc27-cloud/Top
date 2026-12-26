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

  const gridClass =
    filter === 'all'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : filtered.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : filtered.length === 3
      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="gallery" className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
            <p className="type-body mt-2 text-[#515158] sm:mt-3">{copy.subtitle}</p>
          </div>

          <div className="no-scrollbar -mx-4 flex overflow-x-auto px-4 lg:mx-0 lg:px-0">
            <div
              role="tablist"
              aria-label={copy.title}
              className="inline-flex shrink-0 items-center gap-1 rounded-[12px] bg-[#ECEEF2] p-1"
            >
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(tab.id);
                      setLightboxIdx(null);
                    }}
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

        {/* Zero-orphan uniform responsive photo grid */}
        <div className={`mt-8 grid gap-4 ${gridClass}`}>
          {filtered.map((photo, idx) => {
            const isHeroWide = filter === 'all' && (idx === 0 || idx === 1);
            const failed = Boolean(failedIds[photo.id]);
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`card-lift group flex h-full flex-col overflow-hidden rounded-[16px] bg-white text-left ring-1 ring-black/[0.05] ${
                  isHeroWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#ECEEF2] ${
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
                    <div className="flex h-full items-center justify-center px-4 text-center text-[13px] font-medium text-[#515158]">
                      {photo.title[language]}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                    <span className="font-mono-num text-[#0071E3]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{photo.location[language]}</span>
                  </div>
                  <h3 className="mt-1 text-[15px] font-semibold leading-snug text-[#1D1D1F]">
                    {photo.title[language]}
                  </h3>
                  <p className="type-caption mt-1 line-clamp-2 text-[#515158]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[20px] bg-[#1D1D1F] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[12px] text-white/70">
                  {activePhoto.location[language]} · {lightboxIdx + 1} / {filtered.length}
                </p>
                <h3 className="type-headline truncate text-white">
                  {activePhoto.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black p-2 sm:p-4">
              <img
                src={getPhotoSrc(activePhoto)}
                alt={activePhoto.title[language]}
                referrerPolicy="no-referrer"
                onError={() => handlePhotoError(activePhoto)}
                className="max-h-[68vh] w-auto rounded-[12px] object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-[#0071E3]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                aria-label="Next"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-[#0071E3]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="border-t border-white/10 px-4 py-3 text-[13px] text-white/80 sm:px-6">
              {activePhoto.caption[language]}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
