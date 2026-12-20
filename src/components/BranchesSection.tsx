import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, PhoneCall } from 'lucide-react';
import { BRANCHES, BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { SocialIcon } from '@/src/components/SocialIcons';
import type { Branch, Language } from '@/src/types';

interface BranchesSectionProps {
  language: Language;
  fullPage?: boolean;
}

export function BranchesSection({ language, fullPage = false }: BranchesSectionProps) {
  const [selectedId, setSelectedId] = useState<Branch['id']>('chilonzor');
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[language].branches;
  const nav = UI_COPY[language].nav;

  const activeBranch = BRANCHES.find((b) => b.id === selectedId) ?? BRANCHES[0];

  const handleCopyAddress = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  const delta = 0.008;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${activeBranch.lng - delta}%2C${activeBranch.lat - delta}%2C${activeBranch.lng + delta}%2C${activeBranch.lat + delta}&layer=mapnik&marker=${activeBranch.lat}%2C${activeBranch.lng}`;

  return (
    <section
      id="branches"
      className={`border-b border-slate-200 bg-[#F7F8FA] ${
        fullPage ? 'py-12 sm:py-16' : 'py-14 sm:py-16 lg:py-20'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          {fullPage ? (
            <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {copy.title}
            </h1>
          ) : (
            <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {copy.title}
            </h2>
          )}
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Single Top Branch Switcher Tabs */}
        <div role="tablist" aria-label={copy.title} className="mt-8 flex flex-wrap gap-2">
          {BRANCHES.map((branch) => {
            const isSelected = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedId(branch.id);
                  setCopied(false);
                }}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                {branch.name[language]}
              </button>
            );
          })}
        </div>

        {/* Map + Clean Branch Details */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <div className="relative h-72 w-full bg-slate-100 sm:h-[360px]">
              <iframe
                key={activeBranch.id}
                title={activeBranch.name[language]}
                src={osmEmbedUrl}
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                {activeBranch.district[language]}
                {activeBranch.isMain
                  ? language === 'uz'
                    ? ' · Bosh filial'
                    : language === 'de'
                    ? ' · Hauptcampus'
                    : ' · Головной филиал'
                  : ''}
                {activeBranch.isPriority
                  ? language === 'uz'
                    ? ' · Ustuvor dastur'
                    : language === 'de'
                    ? ' · Prioritätsprogramm'
                    : ' · Приоритетная программа'
                  : ''}
              </p>

              <h3 className="font-display mt-2 text-xl font-bold text-slate-950">
                {activeBranch.name[language]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {activeBranch.note[language]}
              </p>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div className="flex items-start gap-2.5 text-slate-900">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <p className="font-medium leading-snug">{activeBranch.address}</p>
                </div>

                <div className="flex items-center gap-2.5 text-slate-700">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="tabular-nums">{activeBranch.schedule}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleCopyAddress(activeBranch.address)}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] sm:text-sm"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? copy.copied : copy.copyAddress}</span>
                </button>

                <a
                  href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:text-sm"
                >
                  <PhoneCall className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{nav.call}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex min-h-[42px] items-center gap-2.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span className="truncate">{BRAND_INFO.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {BRAND_INFO.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <SocialIcon id={soc.id} className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <span className="truncate">{soc.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
