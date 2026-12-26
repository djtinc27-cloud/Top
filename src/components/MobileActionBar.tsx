import { Phone } from 'lucide-react';
import { BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface MobileActionBarProps {
  language: Language;
  onOpenAiChat?: () => void;
}

export function MobileActionBar({ language }: MobileActionBarProps) {
  const navCopy = UI_COPY[language].nav;

  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] bg-white/90 px-4 pt-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
          className="btn-press inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
        >
          <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
          <span>{navCopy.call}</span>
        </a>

        <a
          href={buildHref('/apply', language)}
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/apply', language);
          }}
          className="btn-press inline-flex h-11 items-center justify-center rounded-[12px] bg-[#0071E3] px-4 text-[14px] font-medium text-white hover:bg-[#0062C4]"
        >
          {navCopy.cta}
        </a>
      </div>
    </div>
  );
}
