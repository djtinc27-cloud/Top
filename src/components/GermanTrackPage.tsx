import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { BRANCHES, BRAND_INFO, CAMPUS_IMAGES, PARTNER_LOGOS, UI_COPY } from '@/src/data/topexData';
import { LanguagesCubesSvg } from '@/src/components/TopexArtwork';
import { navigateToRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface GermanTrackPageProps {
  language: Language;
  onApplyForGerman: () => void;
}

export function GermanTrackPage({ language, onApplyForGerman }: GermanTrackPageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = UI_COPY[language].advantages;
  const germanBranch = BRANCHES.find((b) => b.id === 'german');
  const germanPartners = PARTNER_LOGOS.filter(
    (p) => p.countryOrSector === 'Germany' || p.countryOrSector === 'Certification'
  );

  const steps =
    language === 'uz'
      ? [
          'TOPEXda o‘qish',
          'Nemis tili',
          'Kerakli daraja (B1)',
          'Dasturni tanlash',
          'Hujjatlarni topshirish',
          'Viza va rasmiy bosqichlar',
          'Germaniyada o‘qish yoki ish',
        ]
      : language === 'de'
      ? [
          'Studium bei TOPEX',
          'Deutsch lernen',
          'Sprachniveau (B1)',
          'Programm wählen',
          'Unterlagen einreichen',
          'Visum & Verfahren',
          'Studium oder Arbeit in DE',
        ]
      : [
          'Учёба в TOPEX',
          'Немецкий язык',
          'Нужный уровень (B1)',
          'Выбор программы',
          'Подача документов',
          'Процедуры и виза',
          'Учёба или работа в Германии',
        ];

  const cefrLevels =
    language === 'uz'
      ? [
          { code: 'A1', desc: 'Oddiy iboralar', highlight: false },
          { code: 'A2', desc: 'Kundalik mavzular', highlight: false },
          { code: 'B1', desc: 'Odatda Ausbildung vizasi uchun kerak bo‘ladi', highlight: true },
          { code: 'B2', desc: 'O‘qish va ishda erkin muloqot', highlight: false },
        ]
      : language === 'de'
      ? [
          { code: 'A1', desc: 'Einfache Ausdrücke', highlight: false },
          { code: 'A2', desc: 'Alltagsthemen', highlight: false },
          { code: 'B1', desc: 'In der Regel nötig für das Ausbildungsvisum', highlight: true },
          { code: 'B2', desc: 'Sicher in Studium und Beruf', highlight: false },
        ]
      : [
          { code: 'A1', desc: 'Простые фразы', highlight: false },
          { code: 'A2', desc: 'Бытовые темы', highlight: false },
          { code: 'B1', desc: 'Как правило, нужен для визы на Ausbildung', highlight: true },
          { code: 'B2', desc: 'Свободнее в учёбе и на работе', highlight: false },
        ];

  const highlights =
    language === 'uz'
      ? [
          'Yunusobod (Bog‘ishamol ko‘chasi, 276) kampusida alohida o‘quv bloklari',
          'telc xalqaro til sertifikati va nemis texnik standartlariga tayyorgarlik',
          'THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS va vhs bilan hamkorlik',
          '2 yillik o‘qish yakunida davlat namunasidagi diplom + hamkorlarda amaliyot',
        ]
      : language === 'de'
      ? [
          'Eigener Unterrichtsbereich am Campus Yunusabad (Bogishamol-Straße 276)',
          'Vorbereitung auf telc-Sprachzertifikate und praxisorientierte Fachmodule',
          'Direkte Kooperationen: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs',
          'Staatliches Diplom nach 2 Jahren Vollzeitstudium plus Praktikumsvermittlung',
        ]
      : [
          'Собственный учебный корпус в Юнусабаде по адресу ул. Богишамол, 276',
          'Подготовка по международным стандартам и языковой сертификации telc',
          'Прямое сотрудничество: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs',
          'Государственный диплом через 2 года + выход на стажировки и профильные вузы',
        ];

  return (
    <div className="page-enter bg-white">
      <section className="bg-white py-10 sm:py-16">
        <div className="topex-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-caption font-medium text-[#0071E3]">{copy.germanBadge}</p>
            <h1 className="type-large-title mt-2 text-[#1D1D1F]">{copy.germanTitle}</h1>
            <p className="type-body mt-3 max-w-2xl text-[#515158] sm:text-[16px]">
              {copy.germanDesc}
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  onApplyForGerman();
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

          <div className="mx-auto w-full max-w-sm rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] lg:col-span-5">
            <LanguagesCubesSvg />
          </div>
        </div>
      </section>

      {/* Ausbildung split visual */}
      <section className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16">
        <div className="topex-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-title-1 text-[#1D1D1F]">
              {language === 'uz'
                ? 'Ausbildung nima?'
                : language === 'de'
                ? 'Was ist eine Ausbildung?'
                : 'Что такое Ausbildung'}
            </h2>
            <p className="type-body mt-3 text-[#515158]">
              {language === 'uz'
                ? 'Bu Germaniyaning dual kasb-hunar ta’limi tizimi: talaba haftaning bir qismini kollejda nazariya o‘rganishga, bir qismini korxonada amaliyotga bag‘ishlaydi.'
                : language === 'de'
                ? 'Das deutsche System der dualen Berufsausbildung: Ein Teil der Woche findet in der Berufsschule statt, der größere Teil direkt im Betrieb.'
                : 'Это немецкая система дуального профессионального образования. В ней студент часть недели учится в профессиональной школе, а часть работает на предприятии.'}
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[2fr_3fr]">
              <div className="flex min-h-[144px] flex-col justify-between rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05]">
                <span className="type-title-2 text-[#1D1D1F]">Berufsschule</span>
                <span className="type-callout text-[#515158]">
                  {language === 'uz' ? 'Maktabda nazariya' : language === 'de' ? 'Theorie in der Schule' : 'Теория в школе'}
                </span>
              </div>
              <div className="flex min-h-[144px] flex-col justify-between rounded-[16px] bg-[#EFF6FF] p-6 ring-1 ring-[#0071E3]/20">
                <span className="type-title-2 text-[#0071E3]">Betrieb</span>
                <span className="type-callout text-[#1D1D1F]">
                  {language === 'uz' ? 'Korxonada amaliyot' : language === 'de' ? 'Praxis im Unternehmen' : 'Практика на предприятии'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7-step clean progression */}
      <section className="bg-white py-12 sm:py-16">
        <div className="topex-container">
          <h2 className="type-title-1 text-[#1D1D1F]">
            {language === 'uz'
              ? 'Germaniya: 7 qadamli tayyorgarlik'
              : language === 'de'
              ? 'Deutschland: Sieben Schritte zur Vorbereitung'
              : 'Германия: семь шагов подготовки'}
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7 lg:items-end">
            {steps.map((label, idx) => {
              const isTopex = idx < 3;
              const minH = 104 + idx * 18;
              return (
                <li
                  key={label}
                  style={{ minHeight: `${minH}px` }}
                  className={`flex flex-row items-center gap-4 rounded-[16px] p-4 leading-snug ring-1 lg:flex-col lg:items-start lg:justify-between ${
                    isTopex
                      ? 'bg-[#EFF6FF] text-[#1D1D1F] ring-[#0071E3]/20'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.05]'
                  }`}
                >
                  <span
                    className={`font-mono-num text-[20px] font-semibold leading-none ${
                      isTopex ? 'text-[#0071E3]' : 'text-[#6E6E73]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-[13px] font-medium">{label}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* CEFR Levels */}
      <section className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16">
        <div className="topex-container">
          <h2 className="type-title-1 text-[#1D1D1F]">
            {language === 'uz'
              ? 'Nemis tili (CEFR)'
              : language === 'de'
              ? 'Deutsch nach CEFR-Stufen'
              : 'Немецкий язык'}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.6fr_1fr]">
            {cefrLevels.map((lvl) => (
              <div
                key={lvl.code}
                className={`flex min-h-[144px] flex-col justify-between gap-4 rounded-[16px] p-6 ring-1 ${
                  lvl.highlight
                    ? 'bg-[#0071E3] text-white ring-[#0071E3]'
                    : 'bg-white text-[#1D1D1F] ring-black/[0.05]'
                }`}
              >
                <span className="font-display text-[36px] font-semibold leading-none">
                  {lvl.code}
                </span>
                <span className={`type-callout ${lvl.highlight ? 'text-white/90' : 'text-[#515158]'}`}>
                  {lvl.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus & German Partners */}
      <section className="bg-white py-12 sm:py-16">
        <div className="topex-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[20px] bg-[#F5F5F7] ring-1 ring-black/[0.05] lg:col-span-7">
            {!imgFailed && (
              <img
                src={CAMPUS_IMAGES.german}
                alt={copy.germanTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            )}
            <div className="p-6 sm:p-8">
              <h2 className="type-title-2 text-[#1D1D1F]">
                {language === 'uz'
                  ? 'Dasturning asosiy imkoniyatlari'
                  : language === 'de'
                  ? 'Vorteile des Programms'
                  : 'Преимущества германского трека'}
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] text-[#1D1D1F]">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {germanBranch && (
                <div className="mt-6 flex items-start gap-2 border-t border-black/[0.08] pt-4 text-[13px] text-[#515158]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-[#1D1D1F]">{germanBranch.address}</p>
                    <p className="mt-0.5">{germanBranch.schedule}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.05] sm:p-8 lg:col-span-5">
            <h2 className="type-title-2 text-[#1D1D1F]">
              {language === 'uz'
                ? 'Hamkorlar'
                : language === 'de'
                ? 'Partnerinstitutionen'
                : 'Партнёры'}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {germanPartners.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col items-center justify-center rounded-[12px] bg-white p-4 text-center ring-1 ring-black/[0.04]"
                >
                  <img
                    src={p.logoUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-auto max-w-[104px] object-contain"
                  />
                  <span className="mt-2 text-[12px] font-medium text-[#1D1D1F]">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
