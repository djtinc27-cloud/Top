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
      className={`border-t border-black/[0.06] bg-[#F5F5F7] ${fullPage ? 'py-10 sm:py-16' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {fullPage ? (
              <h1 className="type-large-title text-[#1D1D1F]">{copy.title}</h1>
            ) : (
              <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
            )}
            <p className="type-body mt-2 text-[#515158] sm:mt-3">{copy.subtitle}</p>
          </div>

          {!fullPage && (
            <a
              href={buildHref('/licenses', language)}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/licenses', language);
              }}
              className="btn-press inline-flex h-11 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-[10px] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#ECEEF2] lg:self-auto"
            >
              <span>{copy.viewAllBtn}</span>
              <ArrowRight className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Segmented Category Tabs */}
        <div className="no-scrollbar -mx-4 mt-6 flex overflow-x-auto px-4 sm:mt-8 lg:mx-0 lg:px-0">
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex shrink-0 items-center gap-1 rounded-[12px] bg-[#ECEEF2] p-1"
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
                  className={`btn-press inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-[#515158] hover:text-[#1D1D1F]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-num text-[11px] ${
                      active ? 'text-[#0071E3]' : 'text-[#6E6E73]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel: State Licenses */}
        {activeTab === 'licenses' && (
          <div className="mobile-rail mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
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
                className="card-lift group flex h-full flex-col overflow-hidden rounded-[16px] bg-white text-left ring-1 ring-black/[0.05]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#ECEEF2] p-2">
                  <img
                    src={doc.url}
                    alt={doc.title[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-[10px] bg-white object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono-num text-[12px] font-medium text-[#6E6E73]">
                      0{idx + 1} · Topex Texnikum
                    </p>
                    <h3 className="mt-1 text-[14px] font-semibold leading-snug text-[#1D1D1F]">
                      {doc.title[language]}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071E3]">
                    <FileCheck2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.openDoc}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tab Panel: Student or Teacher Certificates */}
        {activeTab !== 'licenses' && (
          <div className="mt-6 sm:mt-8">
            {activeCerts.length === 0 ? (
              <div className="rounded-[16px] bg-white p-8 text-[15px] text-[#515158] ring-1 ring-black/[0.05]">
                {copy.empty}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {activeCerts.map((cert) => (
                  <article
                    key={cert.id}
                    className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-[16px] bg-white ring-1 ring-black/[0.05]"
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
                          className="block aspect-[16/10] w-full overflow-hidden bg-[#ECEEF2]"
                        >
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                          />
                        </button>
                      ) : (
                        <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#EFF6FF]">
                          {cert.type === 'teacher' ? (
                            <GraduationCap className="h-10 w-10 text-[#0071E3]" strokeWidth={1.5} />
                          ) : (
                            <Award className="h-10 w-10 text-[#0071E3]" strokeWidth={1.5} />
                          )}
                        </div>
                      )}

                      <div className="p-4 sm:p-6">
                        <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#6E6E73]">
                          <span className="font-mono-num text-[#0071E3]">{cert.issueYear}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{cert.issuer}</span>
                        </div>
                        <h3 className="type-headline mt-2 text-[#1D1D1F]">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium text-[#1D1D1F]">
                          {cert.recipientName}
                        </p>
                        {cert.description && (
                          <p className="type-callout mt-2 line-clamp-3 text-[#515158]">
                            {cert.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] px-4 py-3 sm:px-6">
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
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:text-[#0062C4]"
                        >
                          <Award className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          <span>{copy.openDoc}</span>
                        </button>
                      ) : (
                        <span className="text-[12px] text-[#6E6E73]">{cert.issueYear}</span>
                      )}

                      {cert.type === 'teacher' && cert.teacherId && (
                        <a
                          href={buildHref(`/teachers/${cert.teacherId}`, language)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToRoute(`/teachers/${cert.teacherId}`, language);
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#1D1D1F] hover:text-[#0071E3]"
                        >
                          <span>{copy.teacherLink}</span>
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] px-4 py-4 sm:px-6">
              <div className="min-w-0">
                {previewDoc.subtitle && (
                  <p className="type-caption truncate font-medium text-[#0071E3]">
                    {previewDoc.subtitle}
                  </p>
                )}
                <h3 className="type-headline mt-0.5 text-[#1D1D1F]">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center overflow-y-auto bg-[#F5F5F7] p-4 sm:p-6">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto rounded-[12px] bg-white object-contain shadow-sm"
              />
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:underline"
              >
                <span>{copy.openDoc}</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
