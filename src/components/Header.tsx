import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Globe,
  Menu,
  Phone,
  X,
} from 'lucide-react';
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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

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
    <>
      {/* Upper Utility Bar — ONLY place phone number appears as text */}
      <div className="border-b border-black/[0.06] bg-[#F5F5F7] text-[#1D1D1F]">
        <div className="topex-container flex h-8 items-center justify-between gap-4 sm:h-9">
          <div className="hidden min-w-0 items-center gap-2 text-[12px] text-[#515158] sm:flex">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]" strokeWidth={1.75} aria-hidden="true" />
            <span className="truncate">{BRAND_INFO.schedule}</span>
          </div>

          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <a
              href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3] sm:text-[13px]"
            >
              <Phone className="h-3.5 w-3.5 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono-num">{BRAND_INFO.phones[0]}</span>
            </a>

            <span className="h-3.5 w-px shrink-0 bg-black/[0.12]" aria-hidden="true" />

            <div ref={langMenuRef} className="relative shrink-0">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Language"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-2 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] sm:text-[13px]"
              >
                <Globe className="h-3.5 w-3.5 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                <span>{activeLang.short}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#6E6E73] transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-[12px] bg-white py-1 text-[#1D1D1F] shadow-lg ring-1 ring-black/[0.08]"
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
                        className={`flex min-h-[40px] w-full items-center justify-between gap-2 px-3 text-left text-[13px] transition-colors ${
                          isSelected
                            ? 'bg-[#EFF6FF] font-semibold text-[#0071E3]'
                            : 'font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-num text-[11px] font-semibold opacity-65">
                            {langOpt.short}
                          </span>
                          <span>{langOpt.label}</span>
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-[#0071E3]" strokeWidth={2} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar — translucent Apple frosted glass */}
      <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-white/85 backdrop-blur-xl">
        <div className="topex-container flex h-14 items-center justify-between gap-4 sm:h-16">
          {/* Brand Wordmark */}
          <a
            href={isAdminView ? './' : buildHref('/', language)}
            onClick={(e) => {
              if (!isAdminView) {
                e.preventDefault();
                handleRouteClick('/');
              }
            }}
            className="flex shrink-0 items-center whitespace-nowrap text-[#1D1D1F] no-underline"
          >
            <span className="font-display text-[20px] font-semibold leading-none tracking-[-0.03em] sm:text-[22px]">
              Topex
            </span>
          </a>

          {/* Desktop Navigation Links */}
          {!isAdminView ? (
            <nav
              aria-label="Основное меню"
              className="hidden items-center gap-6 text-[13px] font-medium text-[#515158] lg:flex xl:gap-8 xl:text-[14px]"
            >
              {navLinks.map((item) => (
                <a
                  key={item.path}
                  href={buildHref(item.path, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick(item.path);
                  }}
                  aria-current={item.active ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap py-2 transition-colors hover:text-[#1D1D1F] ${
                    item.active ? 'font-semibold text-[#0071E3]' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : (
            <div className="hidden lg:block" />
          )}

          {/* Right Primary Action */}
          <div className="flex shrink-0 items-center gap-2">
            {!isAdminView ? (
              <a
                href={buildHref('/apply', language)}
                onClick={(e) => {
                  e.preventDefault();
                  handleRouteClick('/apply');
                }}
                className="btn-press hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4] sm:inline-flex"
              >
                {copy.cta}
              </a>
            ) : (
              <a
                href="./"
                className="btn-press inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#F5F5F7] px-4 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
              >
                {language === 'uz' ? 'Saytga' : language === 'de' ? 'Zur Website' : 'На сайт'}
              </a>
            )}

            {!isAdminView && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.75} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.75} />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Sheet Drawer */}
        {mobileMenuOpen && !isAdminView && (
          <>
            <div
              className="fixed inset-x-0 bottom-0 top-14 z-40 bg-black/25 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-56px)] overflow-y-auto rounded-b-[20px] border-b border-black/[0.08] bg-white px-4 pb-6 pt-2 text-[#1D1D1F] shadow-xl lg:hidden">
              <nav aria-label="Мобильное меню" className="divide-y divide-black/[0.06]">
                <a
                  href={buildHref('/', language)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick('/');
                  }}
                  className="flex min-h-[48px] items-center justify-between py-2 text-[16px] font-medium text-[#1D1D1F]"
                >
                  <span>{copy.home}</span>
                  <ChevronRight className="h-4 w-4 text-[#6E6E73]" strokeWidth={1.75} />
                </a>
                {navLinks.map((item) => (
                  <a
                    key={item.path}
                    href={buildHref(item.path, language)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleRouteClick(item.path);
                    }}
                    className={`flex min-h-[48px] items-center justify-between py-2 text-[16px] font-medium ${
                      item.active ? 'text-[#0071E3]' : 'text-[#1D1D1F]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`h-4 w-4 ${item.active ? 'text-[#0071E3]' : 'text-[#6E6E73]'}`}
                      strokeWidth={1.75}
                    />
                  </a>
                ))}
              </nav>

              {/* Segmented Language Control */}
              <div className="mt-4 grid grid-cols-3 gap-1 rounded-[12px] bg-[#F5F5F7] p-1">
                {LANGUAGE_OPTIONS.map((langOpt) => (
                  <button
                    key={langOpt.code}
                    type="button"
                    onClick={() => {
                      onLanguageChange(langOpt.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-[36px] rounded-[8px] text-[13px] font-medium transition-colors ${
                      language === langOpt.code
                        ? 'bg-white text-[#1D1D1F] shadow-sm'
                        : 'text-[#515158]'
                    }`}
                  >
                    {langOpt.short}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="btn-press flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
                >
                  <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.call}</span>
                </a>
                <a
                  href={buildHref('/apply', language)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick('/apply');
                  }}
                  className="btn-press flex min-h-[48px] items-center justify-center rounded-[12px] bg-[#0071E3] px-4 text-[14px] font-medium text-white hover:bg-[#0062C4]"
                >
                  {copy.cta}
                </a>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
