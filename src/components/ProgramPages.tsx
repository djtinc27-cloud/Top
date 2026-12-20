import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  PhoneCall,
  Wrench,
} from 'lucide-react';
import { BRAND_INFO, DIRECTIONS, PRICING_DATA, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Direction, Language } from '@/src/types';

interface ProgramPagesProps {
  language: Language;
  selectedSlug?: string;
  onApplyForDirection: (directionId: string) => void;
}

export function ProgramsCatalogPage({
  language,
  onApplyForDirection,
}: Omit<ProgramPagesProps, 'selectedSlug'>) {
  const copy = UI_COPY[language].directions;

  return (
    <div className="page-enter bg-[#F7F8FA]">
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold text-[#1D4ED8]">
            Topex Texnikum · 2026/2027
          </p>
          <h1 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2">
          {DIRECTIONS.map((dir) => (
            <article
              key={dir.id}
              className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono-num font-bold text-[#1D4ED8]">
                    {dir.code} · {dir.duration[language]}
                  </span>
                  <span>{dir.studyProcess.rhythm[language].split('·')[0].trim()}</span>
                </div>
                <h2 className="font-display mt-2 text-xl font-bold text-slate-950">
                  {dir.title[language]}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {dir.summary[language]}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {dir.modules.map((m) => (
                    <li key={m.ru} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                      <span>{m[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                <a
                  href={buildHref(`/programs/${dir.slug}`, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/programs/${dir.slug}`, language);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>{copy.detailsBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onApplyForDirection(dir.id);
                    navigateToRoute('/apply', language);
                  }}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50"
                >
                  {copy.applyBtn}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ProgramDetailPage({
  language,
  selectedSlug,
  onApplyForDirection,
}: ProgramPagesProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const direction: Direction =
    DIRECTIONS.find((d) => d.slug === selectedSlug || d.id === selectedSlug) ?? DIRECTIONS[0];

  const backLabel =
    language === 'uz'
      ? 'Barcha 8 yo‘nalish'
      : language === 'de'
      ? 'Alle 8 Programme'
      : 'Все 8 направлений';

  const processHeading =
    language === 'uz'
      ? 'Bu yo‘nalishda o‘qish qanday o‘tadi'
      : language === 'de'
      ? 'So läuft das Studium in dieser Fachrichtung ab'
      : 'Как проходит учёба на этом направлении';

  return (
    <div className="page-enter bg-[#F7F8FA]">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <a
            href={buildHref('/programs', language)}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/programs', language);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </a>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-num text-xs font-semibold text-[#1D4ED8]">
                {direction.code} · {direction.duration[language]}
              </p>
              <h1 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {direction.title[language]}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                {direction.summary[language]}
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-900">
                {direction.outcome[language]}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onApplyForDirection(direction.id);
                    navigateToRoute('/apply', language);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>{UI_COPY[language].nav.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <PhoneCall className="h-4 w-4 text-[#1D4ED8]" />
                  <span>{UI_COPY[language].nav.call}</span>
                </a>
              </div>
            </div>

            {direction.image && !imgFailed && (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-5">
                <img
                  src={direction.image}
                  alt={direction.title[language]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Direction-specific "How Study Works" Block */}
      <section className="border-b border-slate-200 bg-[#0F172A] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                {direction.studyProcess.rhythm[language]}
              </p>
              <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {processHeading}
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs text-slate-200 sm:text-sm">
              <CalendarClock className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span>{direction.studyProcess.schedule[language]}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {direction.studyProcess.steps.map((step, idx) => (
              <article
                key={step.phase.ru}
                className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/90 p-5"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-blue-400">
                  <span>{step.phase[language]}</span>
                  <span className="font-mono-num text-slate-500">0{idx + 1}</span>
                </div>
                <h3 className="font-display mt-3 text-base font-bold leading-snug text-white">
                  {step.title[language]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {step.detail[language]}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Wrench className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>
                  {language === 'uz'
                    ? 'Asosiy vositalar va texnologiyalar'
                    : language === 'de'
                    ? 'Werkzeuge & Ausstattung'
                    : 'Инструменты и оборудование'}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {direction.studyProcess.tools.map((tool) => (
                  <span
                    key={tool.ru}
                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100"
                  >
                    {tool[language]}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Briefcase className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>
                  {language === 'uz'
                    ? 'Amaliyot va stajirovka'
                    : language === 'de'
                    ? 'Praktikum & Partner'
                    : 'Стажировка и практика'}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {direction.studyProcess.internship[language]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules, Career & Pricing */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-slate-950">
                {language === 'uz'
                  ? 'O‘quv dasturi modullari'
                  : language === 'de'
                  ? 'Studienmodule im Überblick'
                  : 'Ключевые модули программы'}
              </h2>
              <ul className="mt-4 space-y-3">
                {direction.modules.map((mod, idx) => (
                  <li
                    key={mod.ru}
                    className="flex items-start gap-3 rounded-lg border border-slate-100 bg-[#F7F8FA] p-3.5 text-sm text-slate-800"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#1D4ED8]">
                      0{idx + 1}
                    </span>
                    <span>{mod[language]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-slate-950">
                {language === 'uz'
                  ? 'Bitiruvdan keyingi karyera va OTM'
                  : language === 'de'
                  ? 'Berufs- & Studienperspektiven'
                  : 'Кем работают выпускники и дальнейший рост'}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {direction.careerPaths.map((cp) => (
                  <li key={cp.ru} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{cp[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-slate-950">
                {UI_COPY[language].admissions.tuitionTitle}
              </h3>
              <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">
                    {language === 'uz' ? 'Ta’lim shakli' : language === 'de' ? 'Format' : 'Формат'}
                  </dt>
                  <dd className="text-right font-medium text-slate-900">
                    {direction.studyFormat[language]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">
                    {language === 'uz' ? 'Kirish imtihoni' : language === 'de' ? 'Aufnahmeprüfung' : 'Экзамен'}
                  </dt>
                  <dd className="text-right font-medium text-slate-900">
                    {direction.examSubjects[language]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">
                    {language === 'uz' ? 'O‘qish narxi' : language === 'de' ? 'Studiengebühr' : 'Обучение'}
                  </dt>
                  <dd className="font-mono-num text-right font-bold text-[#1D4ED8]">
                    {PRICING_DATA.tuitionMonthlyUzs} / {PRICING_DATA.tuitionYearlyUzs}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">
                    {UI_COPY[language].admissions.dormTitle}
                  </dt>
                  <dd className="font-mono-num text-right font-semibold text-slate-900">
                    {PRICING_DATA.dormMonthlyUzs} / {PRICING_DATA.dormYearlyUzs}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  onApplyForDirection(direction.id);
                  navigateToRoute('/apply', language);
                }}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
              >
                <span>{UI_COPY[language].nav.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
