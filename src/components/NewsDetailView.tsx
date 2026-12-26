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
    <section className="page-enter bg-[#F5F5F7] py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href={buildHref('/news', language)}
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/news', language);
          }}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-[14px] font-medium text-[#0071E3] hover:text-[#0062C4]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>{backLabel}</span>
        </a>

        {loading ? (
          <div className="mt-6 h-80 animate-pulse rounded-[20px] bg-white" />
        ) : !article ? (
          <div className="mt-6 rounded-[20px] bg-white p-8 text-center ring-1 ring-black/[0.05]">
            <Newspaper className="mx-auto h-8 w-8 text-[#0071E3]" strokeWidth={1.75} />
            <p className="type-body mt-3 text-[#515158]">
              {language === 'uz'
                ? 'Maqola topilmadi.'
                : language === 'de'
                ? 'Artikel nicht gefunden.'
                : 'Публикация не найдена или снята с публикации.'}
            </p>
          </div>
        ) : (
          <article className="mt-6 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.05]">
            {article.imageUrl && isValidHttpsUrl(article.imageUrl) && !imgFailed && (
              <img
                src={article.imageUrl}
                alt={article.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="max-h-[420px] w-full object-cover"
              />
            )}
            <div className="p-6 sm:p-10">
              <p className="type-caption font-medium text-[#0071E3]">{article.category}</p>
              <h1 className="type-title-1 mt-2 text-[#1D1D1F]">{article.title}</h1>
              <p className="type-body mt-4 rounded-[12px] bg-[#F5F5F7] p-4 font-medium text-[#1D1D1F]">
                {article.summary}
              </p>
              <div className="type-body mt-6 whitespace-pre-line text-[#515158]">
                {article.content}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
