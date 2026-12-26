import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Phone,
  Wrench,
} from 'lucide-react';
import { BRAND_INFO, DIRECTIONS, PRICING_DATA, UI_COPY } from '@/src/data/topexData';
import { ProgrammingLaptopSvg } from '@/src/components/TopexArtwork';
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
    <div className="page-enter bg-[#F5F5F7]">
      <section className="border-b border-black/[0.06] bg-white py-10 sm:py-16">
        <div className="topex-container">
          <p className="type-caption font-medium text-[#0071E3]">
            Topex Texnikum · 2026/2027
          </p>
          <h1 className="type-large-title mt-2 text-[#1D1D1F]">{copy.title}</h1>
          <p className="type-body mt-3 max-w-2xl text-[#515158]">{copy.subtitle}</p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="topex-container grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {DIRECTIONS.map((dir) => (
            <article
              key={dir.id}
              className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-[20px] bg-white p-6 ring-1 ring-black/[0.05] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[#6E6E73]">
                  <span className="font-mono-num font-semibold text-[#0071E3]">
                    {dir.code} · {dir.duration[language]}
                  </span>
                  <span>{dir.studyProcess.rhythm[language].split('·')[0].trim()}</span>
                </div>
                <h2 className="type-title-2 mt-2 text-[#1D1D1F]">{dir.title[language]}</h2>
                <p className="type-callout mt-2 text-[#515158]">{dir.summary[language]}</p>
                <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-[13px] text-[#1D1D1F]">
                  {dir.modules.map((m) => (
                    <li key={m.ru} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} />
                      <span>{m[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 border-t border-black/[0.06] pt-4">
                <a
                  href={buildHref(`/programs/${dir.slug}`, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/programs/${dir.slug}`, language);
                  }}
                  className="btn-press inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4]"
                >
                  <span>{copy.detailsBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onApplyForDirection(dir.id);
                    navigateToRoute('/apply', language);
                  }}
                  className="btn-press inline-flex h-11 items-center justify-center rounded-[10px] bg-[#F5F5F7] px-4 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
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
    <div className="page-enter bg-white">
      <section className="bg-white py-8 sm:py-12 lg:py-16">
        <div className="topex-container">
          <a
            href={buildHref('/programs', language)}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/programs', language);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-[14px] font-medium text-[#0071E3] hover:text-[#0062C4]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>{backLabel}</span>
          </a>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-num text-[13px] font-semibold text-[#0071E3]">
                {direction.code} · {direction.duration[language]}
              </p>
              <h1 className="type-large-title mt-2 text-[#1D1D1F]">{direction.title[language]}</h1>
              <p className="type-body mt-3 max-w-2xl text-[#515158] sm:text-[16px]">
                {direction.summary[language]}
              </p>
              <p className="type-callout mt-2 font-medium text-[#0071E3]">
                {direction.outcome[language]}
              </p>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onApplyForDirection(direction.id);
                    navigateToRoute('/apply', language);
                  }}
                  className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#0071E3] px-6 text-[15px] font-medium text-white hover:bg-[#0062C4]"
                >
                  <span>{UI_COPY[language].nav.cta}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <a
                  href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#F5F5F7] px-6 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
                >
                  <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} />
                  <span>{UI_COPY[language].nav.call}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {direction.image && !imgFailed ? (
                <div className="overflow-hidden rounded-[20px] bg-[#F5F5F7] ring-1 ring-black/[0.05]">
                  <img
                    src={direction.image}
                    alt={direction.title[language]}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="mx-auto max-w-xs rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.05]">
                  <ProgrammingLaptopSvg />
                </div>
              )}
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-black/[0.08] pt-6 sm:grid-cols-4 sm:gap-6">
            <div>
              <dt className="type-footnote text-[#6E6E73]">
                {language === 'uz' ? 'Davomiyligi' : language === 'de' ? 'Dauer' : 'Срок'}
              </dt>
              <dd className="mt-1 text-[16px] font-semibold text-[#1D1D1F]">
                {direction.duration[language]}
              </dd>
            </div>
            <div>
              <dt className="type-footnote text-[#6E6E73]">
                {language === 'uz' ? 'Ta‘lim shakli' : language === 'de' ? 'Format' : 'Формат'}
              </dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#1D1D1F]">
                {direction.studyFormat[language]}
              </dd>
            </div>
            <div>
              <dt className="type-footnote text-[#6E6E73]">
                {language === 'uz' ? 'Narxi (oyiga)' : language === 'de' ? 'Gebühr / Monat' : 'Стоимость / мес'}
              </dt>
              <dd className="font-mono-num mt-1 text-[16px] font-semibold text-[#0071E3]">
                {PRICING_DATA.tuitionMonthlyUzs}
              </dd>
            </div>
            <div>
              <dt className="type-footnote text-[#6E6E73]">
                {language === 'uz' ? 'Kirish imtihoni' : language === 'de' ? 'Aufnahme' : 'Экзамен'}
              </dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#1D1D1F]">
                {direction.examSubjects[language]}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Direction-specific "How Study Works" Block */}
      <section className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16">
        <div className="topex-container">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="type-caption font-medium text-[#0071E3]">
                {direction.studyProcess.rhythm[language]}
              </p>
              <h2 className="type-title-1 mt-1 text-[#1D1D1F]">{processHeading}</h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-[12px] bg-white px-4 py-2 text-[13px] font-medium text-[#515158] ring-1 ring-black/[0.05] lg:self-auto">
              <CalendarClock className="h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
              <span>{direction.studyProcess.schedule[language]}</span>
            </div>
          </div>

          <div className="mobile-rail mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {direction.studyProcess.steps.map((step, idx) => (
              <article
                key={step.phase.ru}
                className="flex h-full flex-col rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05]"
              >
                <div className="flex items-center justify-between text-[12px] font-semibold text-[#0071E3]">
                  <span>{step.phase[language]}</span>
                  <span className="font-mono-num text-[#6E6E73]">0{idx + 1}</span>
                </div>
                <h3 className="type-headline mt-3 text-[#1D1D1F]">{step.title[language]}</h3>
                <p className="type-callout mt-2 text-[#515158]">{step.detail[language]}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05] lg:col-span-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0071E3]">
                <Wrench className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {language === 'uz'
                    ? 'Asosiy vositalar va texnologiyalar'
                    : language === 'de'
                    ? 'Werkzeuge & Ausstattung'
                    : 'Инструменты и оборудование'}
                </span>
              </div>
              <p className="type-callout mt-3 text-[#1D1D1F]">
                {direction.studyProcess.tools.map((t) => t[language]).join(' · ')}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#EFF6FF] p-6 ring-1 ring-[#0071E3]/20 lg:col-span-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0071E3]">
                <Briefcase className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {language === 'uz'
                    ? 'Amaliyot va stajirovka'
                    : language === 'de'
                    ? 'Praktikum & Partner'
                    : 'Стажировка и практика'}
                </span>
              </div>
              <p className="type-callout mt-3 text-[#1D1D1F]">
                {direction.studyProcess.internship[language]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules, Career & Pricing */}
      <section className="bg-white py-12 sm:py-16">
        <div className="topex-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] sm:p-8">
              <h2 className="type-title-2 text-[#1D1D1F]">
                {language === 'uz'
                  ? 'O‘quv dasturi modullari'
                  : language === 'de'
                  ? 'Studienmodule im Überblick'
                  : 'Ключевые модули программы'}
              </h2>
              <ul className="mt-4 space-y-2">
                {direction.modules.map((mod, idx) => (
                  <li
                    key={mod.ru}
                    className="flex items-start gap-3 rounded-[12px] bg-white p-4 text-[14px] text-[#1D1D1F] ring-1 ring-black/[0.04]"
                  >
                    <span className="font-mono-num text-[13px] font-semibold text-[#0071E3]">
                      0{idx + 1}
                    </span>
                    <span className="font-medium">{mod[language]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] sm:p-8">
              <h2 className="type-title-2 text-[#1D1D1F]">
                {language === 'uz'
                  ? 'Bitiruvdan keyingi karyera va OTM'
                  : language === 'de'
                  ? 'Berufs- & Studienperspektiven'
                  : 'Кем работают выпускники и дальнейший рост'}
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-[#1D1D1F]">
                {direction.careerPaths.map((cp) => (
                  <li key={cp.ru} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} />
                    <span>{cp[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.05] sm:p-8">
              <h3 className="type-title-2 text-[#1D1D1F]">
                {UI_COPY[language].admissions.tuitionTitle}
              </h3>
              <dl className="mt-4 divide-y divide-black/[0.08] text-[14px]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#515158]">
                    {language === 'uz' ? 'Ta’lim shakli' : language === 'de' ? 'Format' : 'Формат'}
                  </dt>
                  <dd className="text-right font-semibold text-[#1D1D1F]">
                    {direction.studyFormat[language]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#515158]">
                    {language === 'uz' ? 'Kirish imtihoni' : language === 'de' ? 'Aufnahmeprüfung' : 'Экзамен'}
                  </dt>
                  <dd className="text-right font-semibold text-[#1D1D1F]">
                    {direction.examSubjects[language]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#515158]">
                    {language === 'uz' ? 'O‘qish narxi' : language === 'de' ? 'Studiengebühr' : 'Обучение'}
                  </dt>
                  <dd className="font-mono-num text-right font-semibold text-[#0071E3]">
                    {PRICING_DATA.tuitionMonthlyUzs} / {PRICING_DATA.tuitionYearlyUzs}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#515158]">{UI_COPY[language].admissions.dormTitle}</dt>
                  <dd className="font-mono-num text-right font-semibold text-[#1D1D1F]">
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
                className="btn-press mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-[#0071E3] px-5 text-[15px] font-medium text-white hover:bg-[#0062C4]"
              >
                <span>{UI_COPY[language].nav.cta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
