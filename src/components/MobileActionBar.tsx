import { MessageSquare, Phone, Send } from 'lucide-react';
import { BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface MobileActionBarProps {
  language: Language;
  onOpenAiChat: () => void;
}

export function MobileActionBar({ language, onOpenAiChat }: MobileActionBarProps) {
  const navCopy = UI_COPY[language].nav;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-900"
        >
          <Phone className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
          <span>{navCopy.call}</span>
        </a>

        <a
          href={buildHref('/apply', language)}
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/apply', language);
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-2 text-xs font-semibold text-white"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{navCopy.cta}</span>
        </a>

        <button
          type="button"
          onClick={onOpenAiChat}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-2 text-xs font-semibold text-white"
        >
          <MessageSquare className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>{navCopy.aiChat}</span>
        </button>
      </div>
    </div>
  );
}
