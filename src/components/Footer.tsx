import { PhoneCall } from 'lucide-react';
import { BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { SocialIcon } from '@/src/components/SocialIcons';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface FooterProps {
  language: Language;
  onLanguageChange?: (lang: Language) => void;
}

export function Footer({ language, onLanguageChange }: FooterProps) {
  const copy = UI_COPY[language].footer;
  const nav = UI_COPY[language].nav;

  const links = [
    { path: '/programs', label: nav.programs },
    { path: '/german-texnikum', label: nav.german },
    { path: '/teachers', label: nav.teachers },
    { path: '/licenses', label: nav.licenses },
    { path: '/campuses', label: nav.campuses },
    { path: '/news', label: nav.news },
    { path: '/apply', label: nav.cta },
  ];

  return (
    <footer className="bg-[#0F172A] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-lg font-bold text-white">Topex Texnikum</span>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              {language === 'ru'
                ? 'Частный офлайн-техникум в Ташкенте с 2022 года. Диплом государственного образца.'
                : language === 'uz'
                ? '2022-yildan beri Toshkentdagi xususiy oflayn texnikum. Davlat namunasidagi diplom.'
                : 'Privates Präsenz-Technikum in Taschkent seit 2022. Staatlich anerkanntes Diplom.'}
            </p>
            {onLanguageChange && (
              <div className="mt-4 inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1 text-xs">
                {(['ru', 'uz', 'de'] as const).map((langOpt) => (
                  <button
                    key={langOpt}
                    type="button"
                    onClick={() => onLanguageChange(langOpt)}
                    className={`rounded-md px-2.5 py-1 font-medium uppercase transition-colors ${
                      language === langOpt
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {langOpt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {language === 'ru' ? 'Разделы сайта' : language === 'uz' ? 'Bo‘limlar' : 'Navigation'}
            </h4>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
              {links.map((item) => (
                <li key={item.path}>
                  <a
                    href={buildHref(item.path, language)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(item.path, language);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {language === 'ru' ? 'Контакты' : language === 'uz' ? 'Aloqa' : 'Kontakte'}
            </h4>
            <div className="mt-3 space-y-2.5 text-xs text-slate-300">
              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-semibold text-white transition-colors hover:border-blue-400 hover:text-blue-200"
              >
                <PhoneCall className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>{nav.call}</span>
              </a>
              <p>
                <a href={`mailto:${BRAND_INFO.email}`} className="transition-colors hover:text-white">
                  {BRAND_INFO.email}
                </a>
              </p>
              <p className="text-slate-400">{BRAND_INFO.schedule}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {language === 'ru' ? 'Сообщества' : language === 'uz' ? 'Ijtimoiy tarmoqlar' : 'Kanäle'}
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              {BRAND_INFO.socials.map((soc) => (
                <li key={soc.id}>
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                  >
                    <SocialIcon id={soc.id} className="h-3.5 w-3.5 text-slate-400" />
                    <span>
                      {soc.label} ({soc.handle})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {copy.rights}
          </p>
          <p>{BRAND_INFO.schedule}</p>
        </div>
      </div>
    </footer>
  );
}
