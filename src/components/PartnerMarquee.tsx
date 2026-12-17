import { useEffect, useRef, useState } from 'react';
import { PARTNER_LOGOS, UI_COPY } from '@/src/data/topexData';
import type { Language, PartnerLogo } from '@/src/types';

interface PartnerMarqueeProps {
  language: Language;
}

function PartnerCard({
  partner,
  index,
  isDuplicate = false,
}: {
  partner: PartnerLogo;
  index: number;
  isDuplicate?: boolean;
}) {
  const [attempt, setAttempt] = useState(0);
  const [imgError, setImgError] = useState(false);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setAttempt(0);
    setImgError(false);
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, [partner.logoUrl]);

  const handleImageError = () => {
    if (attempt < 2) {
      const delayMs = 1100 + index * 120 + attempt * 1000;
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
      retryTimerRef.current = window.setTimeout(() => {
        setAttempt((prev) => prev + 1);
      }, delayMs);
    } else {
      setImgError(true);
    }
  };

  const imgSrc =
    attempt === 0 ? partner.logoUrl : `${partner.logoUrl}?retry=${attempt}`;

  return (
    <div
      className="group flex h-20 w-60 shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors duration-150 hover:border-slate-300"
      title={partner.name}
    >
      <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-white p-1.5">
        {!imgError ? (
          <img
            src={imgSrc}
            alt={partner.name}
            loading={isDuplicate || index >= 6 ? 'lazy' : 'eager'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="font-mono-num text-xs font-semibold uppercase tracking-tight text-slate-500">
            {partner.name.slice(0, 3)}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-semibold text-slate-900">
          {partner.name}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-slate-500">
          {partner.countryOrSector}
        </div>
      </div>
    </div>
  );
}

export function PartnerMarquee({ language }: PartnerMarqueeProps) {
  const copy = UI_COPY[language].marquee;

  return (
    <section
      aria-label={copy.title}
      className="border-b border-slate-200 bg-[#F7F8FA] py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-sm font-semibold tracking-tight text-slate-700">
            {copy.title}
          </h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {language === 'ru'
              ? `${PARTNER_LOGOS.length} организаций-партнёров`
              : language === 'uz'
              ? `${PARTNER_LOGOS.length} ta hamkor tashkilot`
              : `${PARTNER_LOGOS.length} partner organizations`}
          </p>
        </div>
      </div>

      <div className="marquee-container relative mt-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F7F8FA] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F7F8FA] to-transparent sm:w-20" />

        <div className="marquee-track gap-4 px-4">
          {PARTNER_LOGOS.map((partner, idx) => (
            <PartnerCard key={`a-${partner.id}`} partner={partner} index={idx} />
          ))}
          {PARTNER_LOGOS.map((partner, idx) => (
            <PartnerCard
              key={`b-${partner.id}`}
              partner={partner}
              index={idx}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </section>
  );
}
