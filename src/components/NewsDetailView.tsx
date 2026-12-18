import { useEffect, useState } from 'react';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { fetchPublishedNewsById } from '@/src/services/firebase';
import { isValidHttpsUrl } from '@/src/security/validation';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language, NewsArticle } from '@/src/types';

interface NewsDetailViewProps {
  articleId: string;
  language: Language;
  onLoadedMeta?: (title: string, summary: string) => void;
}

export function NewsDetailView({ articleId, language, onLoadedMeta }: NewsDetailViewProps) {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const doc = await fetchPublishedNewsById(articleId);
        if (active) {
          setArticle(doc);
          if (doc && onLoadedMeta) {
            onLoadedMeta(doc.title, doc.summary);
          }
        }
      } catch {
        if (active) setArticle(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [articleId, onLoadedMeta]);

  const backLabel =
    language === 'uz'
      ? 'Barcha yangiliklar'
      : language === 'de'
      ? 'Alle Neuigkeiten'
      : 'Все новости';

  return (
    <section className="page-enter bg-[#F7F8FA] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href={buildHref('/news', language)}
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/news', language);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </a>

        {loading ? (
          <div className="mt-6 h-72 animate-pulse rounded-xl bg-slate-200" />
        ) : !article ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center">
            <Newspaper className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm text-slate-600">
              {language === 'uz'
                ? 'Maqola topilmadi.'
                : language === 'de'
                ? 'Artikel nicht gefunden.'
                : 'Публикация не найдена или снята с публикации.'}
            </p>
          </div>
        ) : (
          <article className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {article.imageUrl && isValidHttpsUrl(article.imageUrl) && !imgFailed && (
              <img
                src={article.imageUrl}
                alt={article.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="max-h-96 w-full border-b border-slate-200 object-cover"
              />
            )}
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#1D4ED8]">{article.category}</p>
              <h1 className="font-display mt-2 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base font-medium leading-relaxed text-slate-700">
                {article.summary}
              </p>
              <div className="mt-6 whitespace-pre-line border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700">
                {article.content}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
