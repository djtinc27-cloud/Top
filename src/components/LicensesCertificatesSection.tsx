import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, ExternalLink, FileCheck2, GraduationCap, X } from 'lucide-react';
import { DEFAULT_CERTIFICATES, LICENSE_DOCUMENTS, UI_COPY } from '@/src/data/topexData';
import { fetchPublishedCertificates } from '@/src/services/firebase';
import { isValidHttpsUrl } from '@/src/security/validation';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { CertificateRecord, Language } from '@/src/types';

interface LicensesCertificatesSectionProps {
  language: Language;
  fullPage?: boolean;
  refreshSignal?: number;
}

type CertTab = 'licenses' | 'students' | 'teachers';

export function LicensesCertificatesSection({
  language,
  fullPage = false,
  refreshSignal = 0,
}: LicensesCertificatesSectionProps) {
  const [activeTab, setActiveTab] = useState<CertTab>('licenses');
  const [certificates, setCertificates] = useState<CertificateRecord[]>(DEFAULT_CERTIFICATES);
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    subtitle?: string;
    url: string;
  } | null>(null);
  const copy = UI_COPY[language].licenses;

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const docs = await fetchPublishedCertificates(50);
        if (active && docs.length > 0) {
          setCertificates(docs);
        }
      } catch {
        // Keep starter certificates fallback
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [refreshSignal]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewDoc]);

  const studentCerts = useMemo(
    () => certificates.filter((c) => c.type === 'student'),
    [certificates]
  );
  const teacherCerts = useMemo(
    () => certificates.filter((c) => c.type === 'teacher'),
    [certificates]
  );

  const tabs: Array<{ id: CertTab; label: string; count: number }> = [
    { id: 'licenses', label: copy.tabs.licenses, count: LICENSE_DOCUMENTS.length },
    { id: 'students', label: copy.tabs.students, count: studentCerts.length },
    { id: 'teachers', label: copy.tabs.teachers, count: teacherCerts.length },
  ];

  const activeCerts = activeTab === 'students' ? studentCerts : teacherCerts;

  return (
    <section
      id="licenses"
      className={`border-b border-slate-200 bg-white ${
        fullPage ? 'py-12 sm:py-16' : 'py-14 sm:py-16 lg:py-20'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {fullPage ? (
              <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {copy.title}
              </h1>
            ) : (
              <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {copy.title}
              </h2>
            )}
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{copy.subtitle}</p>
          </div>

          {!fullPage && (
            <a
              href={buildHref('/licenses', language)}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/licenses', language);
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] lg:self-auto"
            >
              <span>{copy.viewAllBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={copy.title}
          className="mt-8 inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-[#F7F8FA] p-1"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-700 hover:bg-white hover:text-slate-950'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-num text-[11px] ${
                    active ? 'text-blue-200' : 'text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel: State Licenses */}
        {activeTab === 'licenses' && (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LICENSE_DOCUMENTS.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                onClick={() =>
                  setPreviewDoc({
                    title: doc.title[language],
                    subtitle: 'Topex Texnikum · Uzbekistan',
                    url: doc.url,
                  })
                }
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] text-left transition-colors hover:border-[#1D4ED8]/60"
              >
                <div className="aspect-[4/5] w-full overflow-hidden border-b border-slate-200 bg-white p-2">
                  <img
                    src={doc.url}
                    alt={doc.title[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono-num text-[11px] font-semibold text-[#1D4ED8]">
                      0{idx + 1} · Topex Texnikum
                    </p>
                    <h3 className="font-display mt-1 text-sm font-bold leading-snug text-slate-950">
                      {doc.title[language]}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.openDoc}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tab Panel: Student or Teacher Certificates */}
        {activeTab !== 'licenses' && (
          <div className="mt-6">
            {activeCerts.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-8 text-sm text-slate-600">
                {copy.empty}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {activeCerts.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] transition-colors hover:border-slate-300"
                  >
                    <div>
                      {cert.imageUrl && isValidHttpsUrl(cert.imageUrl) ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewDoc({
                              title: cert.title,
                              subtitle: `${cert.recipientName} · ${cert.issuer} (${cert.issueYear})`,
                              url: cert.imageUrl!,
                            })
                          }
                          className="block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-white"
                        >
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                          />
                        </button>
                      ) : (
                        <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-slate-200 bg-slate-100">
                          {cert.type === 'teacher' ? (
                            <GraduationCap className="h-10 w-10 text-slate-400" />
                          ) : (
                            <Award className="h-10 w-10 text-slate-400" />
                          )}
                        </div>
                      )}

                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#1D4ED8]">
                          <span className="font-mono-num">{cert.issueYear}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{cert.issuer}</span>
                        </div>
                        <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-slate-950">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-semibold text-slate-800">
                          {cert.recipientName}
                        </p>
                        {cert.description && (
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                            {cert.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3">
                      {cert.imageUrl && isValidHttpsUrl(cert.imageUrl) ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewDoc({
                              title: cert.title,
                              subtitle: `${cert.recipientName} · ${cert.issuer} (${cert.issueYear})`,
                              url: cert.imageUrl!,
                            })
                          }
                          className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                        >
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.openDoc}</span>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">{cert.issueYear}</span>
                      )}

                      {cert.type === 'teacher' && cert.teacherId && (
                        <a
                          href={buildHref(`/teachers/${cert.teacherId}`, language)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToRoute(`/teachers/${cert.teacherId}`, language);
                          }}
                          className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#1D4ED8]"
                        >
                          <span>{copy.teacherLink}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Document Lightbox Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                {previewDoc.subtitle && (
                  <p className="truncate text-xs font-medium text-[#1D4ED8]">
                    {previewDoc.subtitle}
                  </p>
                )}
                <h3 className="font-display text-base font-bold text-slate-950">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center overflow-y-auto bg-slate-100 p-5">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto rounded-lg border border-slate-200 bg-white object-contain"
              />
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                <span>{copy.openDoc}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
