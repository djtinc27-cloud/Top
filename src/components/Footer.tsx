import { Phone } from 'lucide-react';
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

  const techLinks = [
    { path: '/teachers', label: nav.teachers },
    { path: '/licenses', label: nav.licenses },
    { path: '/campuses', label: nav.campuses },
    { path: '/news', label: nav.news },
  ];

  const studyLinks = [
    { path: '/programs', label: nav.programs },
    { path: '/german-texnikum', label: nav.german },
    { path: '/apply', label: nav.cta },
  ];

  return (
    <footer className="border-t border-black/[0.08] bg-[#F5F5F7] pb-20 text-[#1D1D1F] md:pb-0">
      <div className="topex-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="font-display text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#1D1D1F]">
              Topex
            </div>
            <p className="type-callout mt-3 max-w-xs text-[#515158]">
              {language === 'ru'
                ? 'Частный офлайн-техникум в Ташкенте с 2022 года: 4 филиала, практика и диплом государственного образца.'
                : language === 'uz'
                ? '2022-yildan beri Toshkentdagi xususiy oflayn texnikum: 4 ta filial, amaliyot va davlat diplomi.'
                : 'Privates Präsenz-Technikum in Taschkent seit 2022: 4 Standorte, Praxis und staatliches Diplom.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="btn-press inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4]"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{nav.call}</span>
              </a>

              {onLanguageChange && (
                <div className="inline-flex items-center gap-0.5 rounded-[10px] bg-white p-1 ring-1 ring-black/[0.06]">
                  {(['ru', 'uz', 'de'] as const).map((langOpt) => (
                    <button
                      key={langOpt}
                      type="button"
                      onClick={() => onLanguageChange(langOpt)}
                      className={`h-8 rounded-[8px] px-2.5 text-[12px] font-medium uppercase transition-colors ${
                        language === langOpt
                          ? 'bg-[#0071E3] text-white'
                          : 'text-[#515158] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {langOpt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="type-caption font-semibold text-[#1D1D1F]">
                {language === 'ru' ? 'Техникум' : language === 'uz' ? 'Texnikum' : 'Technikum'}
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#515158]">
                {techLinks.map((item) => (
                  <li key={item.path}>
                    <a
                      href={buildHref(item.path, language)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(item.path, language);
                      }}
                      className="inline-block py-0.5 transition-colors hover:text-[#0071E3]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-caption font-semibold text-[#1D1D1F]">
                {language === 'ru' ? 'Обучение' : language === 'uz' ? 'Ta‘lim' : 'Studium'}
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#515158]">
                {studyLinks.map((item) => (
                  <li key={item.path}>
                    <a
                      href={buildHref(item.path, language)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(item.path, language);
                      }}
                      className="inline-block py-0.5 transition-colors hover:text-[#0071E3]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-block py-0.5 transition-colors hover:text-[#0071E3]"
                  >
                    {BRAND_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="type-caption font-semibold text-[#1D1D1F]">
                {language === 'ru' ? 'Сообщества' : language === 'uz' ? 'Ijtimoiy tarmoqlar' : 'Kanäle'}
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#515158]">
                {BRAND_INFO.socials.map((soc) => (
                  <li key={soc.id}>
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-0.5 transition-colors hover:text-[#0071E3]"
                    >
                      <SocialIcon id={soc.id} className="h-4 w-4 text-[#6E6E73]" />
                      <span>{soc.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-black/[0.08] pt-6 text-[12px] text-[#6E6E73] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {copy.rights}
          </p>
          <p>{BRAND_INFO.schedule}</p>
        </div>
      </div>
    </footer>
  );
}
