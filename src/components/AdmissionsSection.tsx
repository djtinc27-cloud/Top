import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ADMISSION_STEPS, OBJECTIONS_MATRIX, PRICING_DATA, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface AdmissionsSectionProps {
  language: Language;
}

export function AdmissionsSection({ language }: AdmissionsSectionProps) {
  const [openObjId, setOpenObjId] = useState<string | null>(OBJECTIONS_MATRIX[0]?.id ?? null);
  const copy = UI_COPY[language].admissions;

  return (
    <section id="admissions" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Pricing comparison table + 4 Admission Stages */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] lg:col-span-5">
            <div className="border-b border-slate-200 bg-white px-6 py-5">
              <p className="text-xs font-medium text-slate-500">
                {language === 'uz'
                  ? 'O‘zbek so‘midagi narxlar (UZS)'
                  : language === 'de'
                  ? 'Gebühren in Usbekischen Som (UZS)'
                  : 'Стоимость в узбекских сумах (UZS)'}
              </p>
              <h3 className="font-display mt-1 text-lg font-bold text-slate-950">
                {copy.tuitionTitle}
              </h3>
            </div>

            <div className="divide-y divide-slate-200 px-6">
              <div className="flex items-baseline justify-between py-4">
                <span className="text-sm text-slate-600">
                  {language === 'uz' ? 'Oyiga' : language === 'de' ? 'Monatlich' : 'Ежемесячно'}
                </span>
                <span className="font-mono-num text-base font-bold text-slate-950">
                  {copy.tuitionMonth}
                </span>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <span className="text-sm text-slate-600">
                  {language === 'uz' ? 'Bir o‘quv yili' : language === 'de' ? 'Pro Studienjahr' : 'За учебный год'}
                </span>
                <span className="font-mono-num text-base font-bold text-[#1D4ED8]">
                  {copy.tuitionYear}
                </span>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <span className="text-sm text-slate-600">
                  {copy.dormTitle} ({language === 'uz' ? 'oyiga' : language === 'de' ? 'Monat' : 'в мес'})
                </span>
                <span className="font-mono-num text-sm font-semibold text-slate-900">
                  {copy.dormMonth}
                </span>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <span className="text-sm text-slate-600">
                  {copy.dormTitle} ({language === 'uz' ? 'yiliga' : language === 'de' ? 'Jahr' : 'в год'})
                </span>
                <span className="font-mono-num text-sm font-semibold text-slate-900">
                  {copy.dormYear}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-white px-6 py-4">
              <p className="text-xs leading-relaxed text-slate-600">{copy.grantsNote}</p>
              <p className="mt-1.5 text-xs font-medium text-slate-800">
                {PRICING_DATA.activeIntakeMonths[language]}
              </p>
            </div>
          </div>

          {/* 4 Admission Stages */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="font-mono-num text-xs font-semibold text-[#1D4ED8]">
                    {language === 'uz'
                      ? `${item.step}-bosqich`
                      : language === 'de'
                      ? `Schritt ${item.step}`
                      : `Этап ${item.step}`}
                  </span>
                  <h3 className="font-display mt-2 text-base font-bold text-slate-950">
                    {item.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expanded Objections & Trust Matrix */}
        <div className="mt-14">
          <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">
            {copy.objectionsTitle}
          </h3>
          <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {OBJECTIONS_MATRIX.map((item) => {
              const isOpen = openObjId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenObjId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-slate-950 sm:text-base">
                        {item.concern[language]}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-[#1D4ED8]">
                        {item.metric[language]}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-[#F7F8FA] px-5 py-4 text-sm leading-relaxed text-slate-700">
                      {item.proof[language]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
