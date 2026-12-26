import { ArrowRight, MessageSquare } from 'lucide-react';
import { UI_COPY } from '@/src/data/topexData';
import { SocialIcon } from '@/src/components/SocialIcons';
import type { Language } from '@/src/types';

interface ConsultationStripProps {
  language: Language;
  onOpenAiChat: () => void;
}

export function ConsultationStrip({ language, onOpenAiChat }: ConsultationStripProps) {
  const copy = UI_COPY[language].consultationStrip;

  return (
    <section className="border-t border-black/[0.06] bg-white py-10 sm:py-12">
      <div className="topex-container flex flex-col justify-between gap-6 rounded-[20px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="type-title-2 text-[#1D1D1F]">
            {copy.title}
          </h2>
          <p className="type-callout mt-2 text-[#515158]">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <a
            href="https://t.me/topextexnikum"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#ECEEF2]"
          >
            <SocialIcon id="telegram" className="h-4 w-4 text-[#0071E3]" />
            <span>{copy.telegramBtn}</span>
          </a>

          <button
            type="button"
            onClick={onOpenAiChat}
            className="btn-press inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#0071E3] px-5 text-[14px] font-medium text-white hover:bg-[#0062C4]"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.aiBtn}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
