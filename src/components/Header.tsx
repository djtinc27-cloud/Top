import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Clock, Globe, Menu, PhoneCall, X } from 'lucide-react';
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

const LANGUAGE_OPTIONS: ReadonlyArray<{ code: Language; short: string; label: string }> = [
  { code: 'ru', short: 'RU', label: 'Русский' },
  { code: 'uz', short: 'UZ', label: 'O‘zbekcha' },
  { code: 'de', short: 'DE', label: 'Deutsch' },
];

export function Header({
  language,
  onLanguageChange,
  currentRoute,
  isAdminView = false,
  onNavigateHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[language].nav;
  const activeLang = LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [langMenuOpen]);

  const navLinks = [
    {
      path: '/programs',
      label: copy.programs,
      active: currentRoute?.page === 'programs' || currentRoute?.page === 'program-detail',
    },
    {
      path: '/german-texnikum',
      label: copy.german,
      active: currentRoute?.page === 'german',
    },
    {
      path: '/teachers',
      label: copy.teachers,
      active: currentRoute?.page === 'teachers' || currentRoute?.page === 'teacher-detail',
    },
    {
      path: '/licenses',
      label: copy.licenses,
      active: currentRoute?.page === 'licenses',
    },
    {
      path: '/campuses',
      label: copy.campuses,
      active: currentRoute?.page === 'campuses',
    },
    {
      path: '/news',
      label: copy.news,
      active: currentRoute?.page === 'news',
    },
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
    <header className="sticky top-0 z-40 shadow-[0_1px_0_rgba(15,23,42,0.06)]">
      {/* Upper Utility Bar — ONLY place phone number appears as text */}
      <div className="bg-[#0F172A] text-slate-200">
        <div className="mx-auto flex min-h-[40px] max-w-6xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6">
          <div className="hidden min-w-0 items-center gap-2 text-xs text-slate-300 sm:flex">
            <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{BRAND_INFO.schedule}</span>
          </div>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-4">
            <a
              href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-white transition-colors hover:text-blue-300"
            >
              <PhoneCall className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span className="font-mono-num">{BRAND_INFO.phones[0]}</span>
            </a>

            <span className="h-3.5 w-px shrink-0 bg-slate-700" aria-hidden="true" />

            <div ref={langMenuRef} className="relative shrink-0">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Language"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="inline-flex min-h-[28px] items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Globe className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>{activeLang.short}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 top-full z-50 mt-1.5 w-36 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-slate-800 shadow-lg"
                >
                  {LANGUAGE_OPTIONS.map((langOpt) => {
                    const isSelected = language === langOpt.code;
                    return (
                      <button
                        key={langOpt.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onLanguageChange(langOpt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-blue-50 font-semibold text-[#1D4ED8]'
                            : 'font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-num text-[11px] opacity-70">
                            {langOpt.short}
                          </span>
                          <span>{langOpt.label}</span>
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-[#1D4ED8]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6">
          {/* Brand Logo */}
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
                className="h-9 w-auto max-w-[140px] object-contain"
              />
            ) : (
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                Topex Texnikum
              </span>
            )}
          </a>

          {/* Desktop Primary Links */}
          {!isAdminView ? (
            <nav
              aria-label="Primary"
              className="hidden items-center gap-5 text-[13px] font-medium text-slate-700 lg:flex xl:gap-6 xl:text-sm"
            >
              {navLinks.map((item) => (
                <a
                  key={item.path}
                  href={buildHref(item.path, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick(item.path);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                    item.active
                      ? 'font-semibold text-[#1D4ED8] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#1D4ED8]'
                      : 'hover:text-slate-950'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : (
            <div className="hidden lg:block" />
          )}

          {/* Right Action */}
          <div className="flex shrink-0 items-center gap-2.5">
            {!isAdminView ? (
              <a
                href={buildHref('/apply', language)}
                onClick={(e) => {
                  e.preventDefault();
                  handleRouteClick('/apply');
                }}
                className="hidden min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:inline-flex"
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
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && !isAdminView && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-md lg:hidden">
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
                  item.active ? 'bg-blue-50/70 font-semibold text-[#1D4ED8]' : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-3">
              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900"
              >
                <PhoneCall className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>{copy.call}</span>
              </a>
              <a
                href={buildHref('/apply', language)}
                onClick={(e) => {
                  e.preventDefault();
                  handleRouteClick('/apply');
                }}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#1D4ED8] px-3 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                {copy.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
