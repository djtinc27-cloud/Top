import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, FileCheck2, Mail, MapPin, Phone } from 'lucide-react';
import { BRANCHES, BRAND_INFO, UI_COPY } from '@/src/data/topexData';
import { SocialIcon } from '@/src/components/SocialIcons';
import type { Branch, Language } from '@/src/types';

interface BranchesSectionProps {
  language: Language;
  fullPage?: boolean;
  onOpenLicenses?: () => void;
}

export function BranchesSection({
  language,
  fullPage = false,
  onOpenLicenses,
}: BranchesSectionProps) {
  const [selectedId, setSelectedId] = useState<Branch['id']>('chilonzor');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = UI_COPY[language].branches;

  const activeBranch = BRANCHES.find((b) => b.id === selectedId) ?? BRANCHES[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activeBranch.lat},${activeBranch.lng}`;
  const yandexMapsUrl = `https://yandex.com/maps/?pt=${activeBranch.lng},${activeBranch.lat}&z=16&l=map`;

  const delta = 0.008;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${activeBranch.lng - delta}%2C${activeBranch.lat - delta}%2C${activeBranch.lng + delta}%2C${activeBranch.lat + delta}&layer=mapnik&marker=${activeBranch.lat}%2C${activeBranch.lng}`;

  return (
    <section
      id="branches"
      className={`border-b border-slate-200 bg-[#F7F8FA] ${fullPage ? 'py-12 lg:py-16' : 'py-16 lg:py-20'}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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

          {onOpenLicenses && (
            <button
              type="button"
              onClick={onOpenLicenses}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-900 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <FileCheck2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>{UI_COPY[language].advantages.licenseBtn}</span>
            </button>
          )}
        </div>

        {/* Branch Selector Tabs */}
        <div role="tablist" aria-label={copy.title} className="mt-8 flex flex-wrap gap-2">
          {BRANCHES.map((branch) => {
            const isSelected = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(branch.id)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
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

        {/* Interactive Map + Active Branch Info */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <div className="relative h-64 w-full border-b border-slate-200 bg-slate-100 sm:h-72">
              <iframe
                key={activeBranch.id}
                title={activeBranch.name[language]}
                src={osmEmbedUrl}
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{activeBranch.district[language]}</span>
                {activeBranch.isMain && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1D4ED8]">
                      {language === 'uz'
                        ? 'Bosh filial'
                        : language === 'de'
                        ? 'Hauptcampus'
                        : 'Головной филиал'}
                    </span>
                  </>
                )}
                {activeBranch.isPriority && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-amber-700">
                      {language === 'uz'
                        ? 'Ustuvor dastur'
                        : language === 'de'
                        ? 'Prioritätsprogramm'
                        : 'Приоритетная программа'}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-display mt-1.5 text-xl font-bold text-slate-950">
                {activeBranch.name[language]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeBranch.note[language]}
              </p>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className="flex items-start gap-2.5 text-slate-800">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{activeBranch.address}</p>
                    {activeBranch.altAddress && (
                      <p className="mt-0.5 text-xs text-slate-500">{activeBranch.altAddress}</p>
                    )}
                    <p className="font-mono-num mt-1 text-xs text-slate-500">
                      GPS: {activeBranch.coordinatesDms}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-slate-700">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="tabular-nums">{activeBranch.schedule}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => handleCopy(activeBranch.address, 'addr')}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === 'addr' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-500" />
                  )}
                  <span>{copiedKey === 'addr' ? copy.copied : copy.copyAddress}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(activeBranch.coordinatesDms, 'coords')}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === 'coords' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-500" />
                  )}
                  <span>{copiedKey === 'coords' ? copy.copied : copy.copyCoords}</span>
                </button>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  <span>Yandex Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Admissions Contacts & Branded Social Channels */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                {language === 'uz'
                  ? 'Qabul komissiyasi'
                  : language === 'de'
                  ? 'Studienberatung & Zulassung'
                  : 'Приёмная комиссия'}
              </h3>
              <div className="mt-5 space-y-3">
                {BRAND_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex min-h-[44px] items-center gap-3 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <Phone className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span className="font-mono-num">{phone}</span>
                  </a>
                ))}

                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex min-h-[44px] items-center gap-3 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-medium text-slate-500">
                  {language === 'uz'
                    ? 'Xaritadagi barcha 4 ta kampus'
                    : language === 'de'
                    ? 'Alle 4 Standorte im Überblick'
                    : 'Все 4 кампуса на карте'}
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  {BRANCHES.map((b) => (
                    <li key={b.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(b.id)}
                        className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left transition-colors ${
                          b.id === activeBranch.id
                            ? 'bg-[#1D4ED8]/10 font-semibold text-[#1D4ED8]'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">{b.name[language]}</span>
                        <span className="font-mono-num ml-2 shrink-0 text-[11px] text-slate-500">
                          {b.lat.toFixed(3)}, {b.lng.toFixed(3)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs font-medium text-slate-500">
                {language === 'uz'
                  ? 'Rasmiy sahifalar'
                  : language === 'de'
                  ? 'Offizielle Kanäle'
                  : 'Официальные каналы'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {BRAND_INFO.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[42px] items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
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
