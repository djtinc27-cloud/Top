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
      className="flex h-16 w-[224px] shrink-0 items-center gap-3 rounded-[14px] bg-white px-3 py-2 ring-1 ring-black/[0.06] transition-shadow duration-150 hover:shadow-sm sm:h-[72px] sm:w-[240px]"
      title={partner.name}
    >
      <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#F5F5F7] p-1">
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
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-tight text-[#1D1D1F]">
            {partner.name.slice(0, 3)}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-[#1D1D1F]">
          {partner.name}
        </div>
        <div className="mt-0.5 truncate text-[12px] text-[#6E6E73]">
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
      className="border-y border-black/[0.06] bg-[#F5F5F7] py-10 sm:py-12"
    >
      <div className="topex-container">
        <h2 className="type-title-2 text-center text-[#1D1D1F]">
          {copy.title}
        </h2>
      </div>

      <div className="marquee-container relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F5F5F7] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F5F5F7] to-transparent sm:w-24" />

        <div className="marquee-track gap-3 px-4 sm:gap-4">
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
