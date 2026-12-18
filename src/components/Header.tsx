import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute, type AppRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentRoute?: AppRoute;
  isAdminView?: boolean;
  onNavigateHome?: () => void;
}

export function Header({
  language,
  onLanguageChange,
  currentRoute,
  isAdminView = false,
  onNavigateHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const copy = UI_COPY[language].nav;

  const navLinks = [
    { path: '/programs', label: copy.programs, active: currentRoute?.page === 'programs' || currentRoute?.page === 'program-detail' },
    { path: '/german-texnikum', label: copy.german, active: currentRoute?.page === 'german' },
    { path: '/teachers', label: copy.teachers, active: currentRoute?.page === 'teachers' },
    { path: '/campuses', label: copy.campuses, active: currentRoute?.page === 'campuses' },
    { path: '/news', label: copy.news, active: currentRoute?.page === 'news' },
  ];

  const handleRouteClick = (path: string) => {
    setMobileMenuOpen(false);
    if (isAdminView && onNavigateHome) {
      onNavigateHome();
    } else {
      navigateToRoute(path, language);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-6 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={isAdminView ? './' : buildHref('/', language)}
          onClick={(e) => {
            if (!isAdminView) {
              e.preventDefault();
              handleRouteClick('/');
            }
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          {!logoError ? (
            <img
              src={BRAND_INFO.logoUrl}
              alt="Topex Texnikum"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 w-auto max-w-[130px] object-contain"
            />
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Topex Texnikum
            </span>
          )}
        </a>

        {/* Zone 2: 5 concise single-line multi-page links */}
        {!isAdminView ? (
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={buildHref(item.path, language)}
                onClick={(e) => {
                  e.preventDefault();
                  handleRouteClick(item.path);
                }}
                className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                  item.active ? 'font-semibold text-[#1D4ED8]' : 'hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : (
          <div className="hidden lg:block" />
        )}

        {/* Zone 3: RU / UZ / DE switcher + Primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium"
          >
            {(['ru', 'uz', 'de'] as const).map((langOpt) => (
              <button
                key={langOpt}
                type="button"
                onClick={() => onLanguageChange(langOpt)}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-2 py-1 uppercase transition-colors duration-150 sm:px-2.5 ${
                  language === langOpt
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {langOpt}
              </button>
            ))}
          </div>

          {!isAdminView ? (
            <a
              href={buildHref('/apply', language)}
              onClick={(e) => {
                e.preventDefault();
                handleRouteClick('/apply');
              }}
              className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:inline-flex"
            >
              {copy.cta}
            </a>
          ) : (
            <a
              href="./"
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              {language === 'uz' ? 'Saytga' : language === 'de' ? 'Zur Website' : 'На сайт'}
            </a>
          )}

          {!isAdminView && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && !isAdminView && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <a
              href={buildHref('/', language)}
              onClick={(e) => {
                e.preventDefault();
                handleRouteClick('/');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
            >
              {copy.home}
            </a>
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={buildHref(item.path, language)}
                onClick={(e) => {
                  e.preventDefault();
                  handleRouteClick(item.path);
                }}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium hover:bg-slate-50 ${
                  item.active ? 'text-[#1D4ED8]' : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildHref('/apply', language)}
              onClick={(e) => {
                e.preventDefault();
                handleRouteClick('/apply');
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF]"
            >
              {copy.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
