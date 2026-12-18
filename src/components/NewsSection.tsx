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
      className={`border-b border-slate-200 bg-white ${fullPage ? 'py-12 lg:py-16' : 'py-16 lg:py-20'}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            {fullPage ? (
              <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {copy.title}
              </h1>
            ) : (
              <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {copy.title}
              </h2>
            )}
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => setLimitMode((prev) => (prev === 15 ? 50 : 15))}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 sm:text-sm"
            >
              {limitMode === 15 ? copy.showAll : copy.showRecent}
            </button>
          )}
        </div>

        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-xl border border-slate-200 bg-slate-100 p-6"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-[#F7F8FA] p-8">
            <Newspaper className="h-6 w-6 text-slate-400" aria-hidden="true" />
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">{copy.empty}</p>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((article) => {
                const showCover =
                  Boolean(article.imageUrl) &&
                  isValidHttpsUrl(article.imageUrl || '') &&
                  !failedImages[article.id];

                return (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
                  >
                    <div>
                      {showCover ? (
                        <div className="h-44 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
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
                        <div className="flex h-28 items-end border-b border-slate-100 bg-[#F7F8FA] px-6 py-4">
                          <span className="font-mono-num text-xs font-medium text-slate-400">
                            TOPEX NEWS
                          </span>
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-[#1D4ED8]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <time className="tabular-nums">
                            {formatNewsDate(article.createdAtMs, language)}
                          </time>
                        </div>
                        <h3 className="font-display mt-2 text-lg font-bold leading-snug text-slate-950">
                          <a
                            href={buildHref(`/news/${article.id}`, language)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToRoute(`/news/${article.id}`, language);
                            }}
                            className="hover:text-[#1D4ED8]"
                          >
                            {article.title}
                          </a>
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3.5">
                      <a
                        href={buildHref(`/news/${article.id}`, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/news/${article.id}`, language);
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                      >
                        <span>{copy.readMore}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="text-xs text-slate-400 hover:text-slate-700"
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
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-[#1D4ED8]">{selectedArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <time className="tabular-nums">
                    {formatNewsDate(selectedArticle.createdAtMs, language)}
                  </time>
                </div>
                <h3 className="font-display mt-1 text-xl font-bold text-slate-950">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {selectedArticle.imageUrl &&
                isValidHttpsUrl(selectedArticle.imageUrl) &&
                !failedImages[selectedArticle.id] && (
                  <img
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.title}
                    referrerPolicy="no-referrer"
                    className="mb-5 max-h-72 w-full rounded-lg border border-slate-200 object-cover"
                  />
                )}
              <p className="text-sm font-medium leading-relaxed text-slate-800">
                {selectedArticle.summary}
              </p>
              <div className="mt-4 space-y-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {selectedArticle.content}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
