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
    <section className="border-b border-slate-200 bg-[#0F172A] py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="font-display text-balance text-xl font-bold tracking-tight text-white sm:text-2xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href="#apply"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            <span>{copy.applyBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="https://t.me/topextexnikum"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <SocialIcon id="telegram" className="h-4 w-4 text-sky-400" />
            <span>{copy.telegramBtn}</span>
          </a>

          <button
            type="button"
            onClick={onOpenAiChat}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
          >
            <MessageSquare className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{copy.aiBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
