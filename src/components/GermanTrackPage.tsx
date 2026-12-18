import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { BRANCHES, BRAND_INFO, CAMPUS_IMAGES, PARTNER_LOGOS, UI_COPY } from '@/src/data/topexData';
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
    <div className="page-enter bg-[#F7F8FA]">
      <section className="border-b border-slate-200 bg-[#0F172A] py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {copy.germanBadge}
            </p>
            <h1 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {copy.germanTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {copy.germanDesc}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onApplyForGerman();
                  navigateToRoute('/apply', language);
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
              >
                <span>{UI_COPY[language].nav.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="font-mono-num">{BRAND_INFO.phones[0]}</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800 lg:col-span-5">
            {!imgFailed ? (
              <img
                src={CAMPUS_IMAGES.german}
                alt={copy.germanTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-72 w-full object-cover"
              />
            ) : (
              <div className="flex h-72 items-center justify-center p-6 text-sm text-slate-300">
                {copy.germanTitle}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-slate-950">
              {language === 'uz'
                ? 'Dasturning asosiy imkoniyatlari'
                : language === 'de'
                ? 'Vorteile des Programms'
                : 'Преимущества германского трека'}
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {germanBranch && (
              <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                <div>
                  <p className="font-semibold text-slate-900">{germanBranch.address}</p>
                  <p className="font-mono-num mt-0.5">{germanBranch.coordinatesDms}</p>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-slate-950">
              {language === 'uz'
                ? 'Germaniya hamkorlari'
                : language === 'de'
                ? 'Deutsche Partnerinstitutionen'
                : 'Немецкие организации-партнёры'}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {germanPartners.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F7F8FA] p-3 text-center"
                >
                  <img
                    src={p.logoUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-auto max-w-[110px] object-contain"
                  />
                  <span className="mt-2 text-[11px] font-medium text-slate-700">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
