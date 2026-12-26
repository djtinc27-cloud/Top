import { Plus } from 'lucide-react';
import { ADMISSION_STEPS, OBJECTIONS_MATRIX, PRICING_DATA, UI_COPY } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface AdmissionsSectionProps {
  language: Language;
}

export function AdmissionsSection({ language }: AdmissionsSectionProps) {
  const copy = UI_COPY[language].admissions;

  return (
    <section id="admissions" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="topex-container">
        <div className="max-w-2xl">
          <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
          <p className="type-body mt-2 text-[#515158] sm:mt-3">{copy.subtitle}</p>
        </div>

        {/* Clean Tuition Summary + 4 Numbered Admission Steps */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col justify-between rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.05] lg:col-span-5">
            <div>
              <p className="type-caption font-medium text-[#0071E3]">
                {language === 'uz'
                  ? 'O‘zbek so‘midagi narxlar (UZS)'
                  : language === 'de'
                  ? 'Gebühren in Usbekischen Som (UZS)'
                  : 'Стоимость в узбекских сумах (UZS)'}
              </p>
              <h3 className="type-title-2 mt-1 text-[#1D1D1F]">{copy.tuitionTitle}</h3>

              <div className="mt-4 divide-y divide-black/[0.08]">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <span className="type-callout text-[#515158]">
                    {language === 'uz' ? 'Oyiga' : language === 'de' ? 'Monatlich' : 'Ежемесячно'}
                  </span>
                  <span className="font-mono-num text-[15px] font-semibold text-[#1D1D1F]">
                    {copy.tuitionMonth}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <span className="type-callout text-[#515158]">
                    {language === 'uz' ? 'Bir o‘quv yili' : language === 'de' ? 'Pro Studienjahr' : 'За учебный год'}
                  </span>
                  <span className="font-mono-num text-[16px] font-semibold text-[#0071E3]">
                    {copy.tuitionYear}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <span className="type-callout text-[#515158]">
                    {copy.dormTitle} ({language === 'uz' ? 'oyiga' : language === 'de' ? 'Monat' : 'в мес'})
                  </span>
                  <span className="font-mono-num text-[14px] font-semibold text-[#1D1D1F]">
                    {copy.dormMonth}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <span className="type-callout text-[#515158]">
                    {copy.dormTitle} ({language === 'uz' ? 'yiliga' : language === 'de' ? 'Jahr' : 'в год'})
                  </span>
                  <span className="font-mono-num text-[14px] font-semibold text-[#1D1D1F]">
                    {copy.dormYear}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[12px] bg-white p-4 ring-1 ring-black/[0.05]">
              <p className="type-caption text-[#515158]">{copy.grantsNote}</p>
              <p className="type-caption mt-1 font-medium text-[#0071E3]">
                {PRICING_DATA.activeIntakeMonths[language]}
              </p>
            </div>
          </div>

          {/* 4 Numbered Admission Steps */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-[16px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04]"
              >
                <div>
                  <span className="font-mono-num inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[15px] font-semibold text-[#0071E3]">
                    {item.step}
                  </span>
                  <h3 className="type-headline mt-4 text-[#1D1D1F]">
                    {item.title[language]}
                  </h3>
                  <p className="type-callout mt-2 text-[#515158]">
                    {item.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hairline FAQ Accordion */}
        <div className="mt-12 sm:mt-16">
          <h3 className="type-title-2 text-[#1D1D1F]">
            {copy.objectionsTitle}
          </h3>
          <div className="mt-6 border-t border-black/[0.10]">
            {OBJECTIONS_MATRIX.map((item, idx) => (
              <details
                key={item.id}
                open={idx === 0}
                className="border-b border-black/[0.10] py-4 sm:py-6"
              >
                <summary className="flex min-h-[44px] items-start justify-between gap-4 text-left">
                  <div>
                    <span className="block text-[16px] font-semibold leading-snug text-[#1D1D1F] sm:text-[17px]">
                      {item.concern[language]}
                    </span>
                    <span className="type-caption mt-1 block font-medium text-[#0071E3]">
                      {item.metric[language]}
                    </span>
                  </div>
                  <Plus
                    className="accordion-plus mt-1 h-5 w-5 shrink-0 text-[#0071E3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <p className="type-body mt-3 max-w-3xl text-[#515158]">
                  {item.proof[language]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
