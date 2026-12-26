import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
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
      className={`border-t border-black/[0.06] bg-[#F5F5F7] ${fullPage ? 'py-10 sm:py-16' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="topex-container">
        <div className="max-w-2xl">
          {fullPage ? (
            <h1 className="type-large-title text-[#1D1D1F]">{copy.title}</h1>
          ) : (
            <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
          )}
          <p className="type-body mt-2 text-[#515158] sm:mt-3">{copy.subtitle}</p>
        </div>

        {/* Single Top Segmented Branch Switcher (scrollable on mobile) */}
        <div className="no-scrollbar -mx-4 mt-6 flex overflow-x-auto px-4 sm:mt-8 lg:mx-0 lg:px-0">
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex shrink-0 items-center gap-1 rounded-[12px] bg-[#ECEEF2] p-1"
          >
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
                  className={`btn-press min-h-[36px] shrink-0 whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors sm:px-4 ${
                    isSelected
                      ? 'bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-[#515158] hover:text-[#1D1D1F]'
                  }`}
                >
                  {branch.name[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Map + Clean Branch Details (NO coordinates, NO Google/Yandex map links) */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:mt-8 lg:grid-cols-12 lg:gap-6">
          <div className="overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.05] lg:col-span-7">
            <div className="relative h-64 w-full bg-[#ECEEF2] sm:h-96 lg:h-full lg:min-h-[384px]">
              <iframe
                key={activeBranch.id}
                title={activeBranch.name[language]}
                src={osmEmbedUrl}
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] bg-white p-6 ring-1 ring-black/[0.05] lg:col-span-5">
            <div>
              <p className="type-caption font-medium text-[#0071E3]">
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

              <h3 className="type-title-2 mt-1 text-[#1D1D1F]">
                {activeBranch.name[language]}
              </h3>
              <p className="type-callout mt-2 text-[#515158]">
                {activeBranch.note[language]}
              </p>

              <div className="mt-6 space-y-3 border-t border-black/[0.06] pt-4 text-[14px]">
                <div className="flex items-start gap-2 text-[#1D1D1F]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                  <p className="font-medium leading-snug">{activeBranch.address}</p>
                </div>

                <div className="flex items-center gap-2 text-[#515158]">
                  <Clock className="h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">{activeBranch.schedule}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void handleCopyAddress(activeBranch.address)}
                  className="btn-press inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4]"
                >
                  {copied ? (
                    <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? copy.copied : copy.copyAddress}</span>
                </button>

                <a
                  href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="btn-press inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#F5F5F7] px-4 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
                >
                  <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{nav.call}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-black/[0.06] pt-4">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex min-h-[40px] items-center gap-2 rounded-[10px] bg-[#F5F5F7] px-3 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#ECEEF2]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
                <span className="truncate">{BRAND_INFO.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {BRAND_INFO.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] items-center gap-2 rounded-[10px] bg-[#F5F5F7] px-3 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#ECEEF2]"
                  >
                    <SocialIcon id={soc.id} className="h-4 w-4 shrink-0 text-[#0071E3]" />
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
