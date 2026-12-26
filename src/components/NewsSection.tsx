import { useEffect, useState } from 'react';
import { ArrowRight, Newspaper, X } from 'lucide-react';
import { UI_COPY } from '@/src/data/topexData';
import { fetchPublishedNews } from '@/src/services/firebase';
import { isValidHttpsUrl } from '@/src/security/validation';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language, NewsArticle } from '@/src/types';

interface NewsSectionProps {
  language: Language;
  refreshSignal?: number;
  fullPage?: boolean;
}

function formatNewsDate(ms: number, language: Language): string {
  try {
    const locale = language === 'uz' ? 'uz-UZ' : language === 'de' ? 'de-DE' : 'ru-RU';
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

export function NewsSection({ language, refreshSignal = 0, fullPage = false }: NewsSectionProps) {
  const [items, setItems] = useState<NewsArticle[]>([]);
  const [limitMode, setLimitMode] = useState<15 | 50>(fullPage ? 50 : 15);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[language].news;

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const docs = await fetchPublishedNews(limitMode);
        if (active) setItems(docs);
      } catch {
        if (active) setError(copy.error);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [limitMode, refreshSignal, copy.error]);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <section
      id="news"
      className={`bg-white ${fullPage ? 'py-10 sm:py-16' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            {fullPage ? (
              <h1 className="type-large-title text-[#1D1D1F]">{copy.title}</h1>
            ) : (
              <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
            )}
            <p className="type-body mt-2 text-[#515158] sm:mt-3">{copy.subtitle}</p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => setLimitMode((prev) => (prev === 15 ? 50 : 15))}
              className="btn-press inline-flex h-11 shrink-0 items-center justify-center self-start whitespace-nowrap rounded-[10px] bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2] sm:self-auto"
            >
              {limitMode === 15 ? copy.showAll : copy.showRecent}
            </button>
          )}
        </div>

        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="h-72 animate-pulse rounded-[16px] bg-[#F5F5F7]" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-[16px] bg-[#F5F5F7] p-6 text-[14px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.06]">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="mt-8 flex flex-col items-start gap-3 rounded-[16px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04]">
            <Newspaper className="h-6 w-6 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
            <p className="type-body max-w-xl text-[#515158]">{copy.empty}</p>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {items.map((article, idx) => {
                const showCover =
                  Boolean(article.imageUrl) &&
                  isValidHttpsUrl(article.imageUrl || '') &&
                  !failedImages[article.id];
                const isLead = !fullPage && idx === 0 && items.length >= 3;

                return (
                  <article
                    key={article.id}
                    className={`card-lift flex h-full flex-col justify-between overflow-hidden rounded-[16px] bg-[#F5F5F7] ring-1 ring-black/[0.04] ${
                      isLead ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      {showCover ? (
                        <div className={`w-full overflow-hidden bg-[#ECEEF2] ${isLead ? 'aspect-[16/9] sm:aspect-[16/8]' : 'aspect-[16/10]'}`}>
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                            }
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-28 items-end border-b border-black/[0.06] bg-[#EFF6FF]/60 px-6 py-4">
                          <span className="font-mono-num text-[12px] font-semibold text-[#0071E3]">
                            Topex News
                          </span>
                        </div>
                      )}

                      <div className="p-4 sm:p-6">
                        <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                          <span className="text-[#0071E3]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <time className="tabular-nums">
                            {formatNewsDate(article.createdAtMs, language)}
                          </time>
                        </div>
                        <h3
                          className={`font-display mt-2 font-semibold leading-[1.24] tracking-[-0.015em] text-[#1D1D1F] ${
                            isLead ? 'text-[20px] sm:text-[24px]' : 'text-[17px]'
                          }`}
                        >
                          <a
                            href={buildHref(`/news/${article.id}`, language)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToRoute(`/news/${article.id}`, language);
                            }}
                            className="transition-colors hover:text-[#0071E3]"
                          >
                            {article.title}
                          </a>
                        </h3>
                        <p className="type-callout mt-2 line-clamp-3 text-[#515158]">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-black/[0.06] px-4 py-3 sm:px-6">
                      <a
                        href={buildHref(`/news/${article.id}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/news/${article.id}`, language);
                        }}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:text-[#0062C4]"
                      >
                        <span>{copy.readMore}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="min-h-[36px] px-2 text-[12px] font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                      >
                        {language === 'uz' ? 'Tezkor' : language === 'de' ? 'Vorschau' : 'Быстро'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {limitMode === 15 && items.length >= 15 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setLimitMode(50)}
                  className="btn-press h-11 rounded-[10px] bg-[#F5F5F7] px-6 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
                >
                  {copy.showAll}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] px-4 py-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                  <span className="text-[#0071E3]">{selectedArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <time className="tabular-nums">
                    {formatNewsDate(selectedArticle.createdAtMs, language)}
                  </time>
                </div>
                <h3 className="type-title-2 mt-1 text-[#1D1D1F]">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {selectedArticle.imageUrl &&
                isValidHttpsUrl(selectedArticle.imageUrl) &&
                !failedImages[selectedArticle.id] && (
                  <img
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.title}
                    referrerPolicy="no-referrer"
                    className="mb-6 max-h-72 w-full rounded-[12px] object-cover"
                  />
                )}
              <p className="type-body font-medium text-[#1D1D1F]">
                {selectedArticle.summary}
              </p>
              <div className="type-body mt-4 space-y-3 whitespace-pre-line text-[#515158]">
                {selectedArticle.content}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
