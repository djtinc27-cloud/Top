import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Trophy,
  X,
} from 'lucide-react';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_TEACHERS,
  DIRECTIONS,
  getTeacherPortraitFallback,
  UI_COPY,
} from '@/src/data/topexData';
import {
  fetchPublishedCertificates,
  fetchPublishedTeacherById,
  fetchPublishedTeachers,
} from '@/src/services/firebase';
import { IconFrame } from '@/src/components/SocialIcons';
import { isValidHttpsUrl } from '@/src/security/validation';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { CertificateRecord, Language, TeacherProfile } from '@/src/types';

interface TeachersSectionProps {
  language: Language;
  fullPage?: boolean;
  refreshSignal?: number;
  certificatesRefresh?: number;
}

function formatLangLabel(code: TeacherProfile['teachingLanguage']): string {
  if (code === 'uz') return 'O‘ZB';
  if (code === 'ru') return 'RUS';
  if (code === 'de') return 'DE / RUS';
  return 'UZB / RUS';
}

export function TeachersSection({
  language,
  fullPage = false,
  refreshSignal = 0,
  certificatesRefresh = 0,
}: TeachersSectionProps) {
  const [teachers, setTeachers] = useState<TeacherProfile[]>(DEFAULT_TEACHERS);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(DEFAULT_CERTIFICATES);
  const [loading, setLoading] = useState(true);
  const [selectedDirectionFilter, setSelectedDirectionFilter] = useState<string>('all');
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[language].teachers;

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const docs = await fetchPublishedTeachers(50);
        if (active && docs.length > 0) {
          setTeachers(docs);
        }
      } catch {
        // Keep starter faculty fallback
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [refreshSignal]);

  useEffect(() => {
    let active = true;
    const loadCerts = async () => {
      try {
        const docs = await fetchPublishedCertificates(50);
        if (active && docs.length > 0) {
          setCertificates(docs);
        }
      } catch {
        // Keep starter certificates fallback
      }
    };
    void loadCerts();
    return () => {
      active = false;
    };
  }, [certificatesRefresh]);

  const certCountByTeacher = useMemo(() => {
    const map: Record<string, number> = {};
    certificates.forEach((c) => {
      if (c.type === 'teacher' && c.teacherId) {
        map[c.teacherId] = (map[c.teacherId] || 0) + 1;
      }
    });
    return map;
  }, [certificates]);

  const visibleTeachers = useMemo(() => {
    const filtered =
      selectedDirectionFilter === 'all'
        ? teachers
        : teachers.filter((t) => t.directionId === selectedDirectionFilter);
    return fullPage ? filtered : filtered.slice(0, 4);
  }, [teachers, selectedDirectionFilter, fullPage]);

  return (
    <section
      id="teachers"
      className={`bg-white ${fullPage ? 'py-10 sm:py-16' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="topex-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
              href={buildHref('/teachers', language)}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/teachers', language);
              }}
              className="btn-press inline-flex h-11 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-[10px] bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2] sm:self-auto"
            >
              <span>{copy.viewAll}</span>
              <ArrowRight className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>

        {fullPage && (
          <div className="no-scrollbar -mx-4 mt-6 flex overflow-x-auto px-4 sm:mt-8 lg:mx-0 lg:flex-wrap lg:px-0">
            <div className="inline-flex shrink-0 flex-nowrap gap-2 lg:flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedDirectionFilter('all')}
                className={`btn-press h-9 shrink-0 whitespace-nowrap rounded-[10px] px-3 text-[13px] font-medium transition-colors ${
                  selectedDirectionFilter === 'all'
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] text-[#515158] hover:bg-[#ECEEF2] hover:text-[#1D1D1F]'
                }`}
              >
                {UI_COPY[language].directions.filters.all}
              </button>
              {DIRECTIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDirectionFilter(d.id)}
                  className={`btn-press h-9 shrink-0 whitespace-nowrap rounded-[10px] px-3 text-[13px] font-medium transition-colors ${
                    selectedDirectionFilter === d.id
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-[#F5F5F7] text-[#515158] hover:bg-[#ECEEF2] hover:text-[#1D1D1F]'
                  }`}
                >
                  {d.title[language]}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && teachers.length === 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 animate-pulse rounded-[16px] bg-[#F5F5F7]" />
            ))}
          </div>
        ) : visibleTeachers.length === 0 ? (
          <div className="mt-8 rounded-[16px] bg-[#F5F5F7] p-8 text-[15px] text-[#515158]">
            {copy.empty}
          </div>
        ) : (
          <div className="mobile-rail mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTeachers.map((teacher, idx) => {
              const dir = DIRECTIONS.find((d) => d.id === teacher.directionId);
              const useCustomUrl =
                Boolean(teacher.photoUrl) &&
                isValidHttpsUrl(teacher.photoUrl || '') &&
                !failedPhotos[teacher.id];
              const imgSrc = useCustomUrl
                ? teacher.photoUrl!
                : getTeacherPortraitFallback(teacher.directionId, idx);
              const certCount = certCountByTeacher[teacher.id] || 0;

              return (
                <a
                  key={teacher.id}
                  href={buildHref(`/teachers/${teacher.id}`, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/teachers/${teacher.id}`, language);
                  }}
                  className="card-lift group flex h-full flex-col justify-between overflow-hidden rounded-[16px] bg-[#F5F5F7] ring-1 ring-black/[0.04]"
                >
                  <div>
                    <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#ECEEF2]">
                      <img
                        src={imgSrc}
                        alt={teacher.fullName}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPhotos((prev) => ({ ...prev, [teacher.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-4">
                      <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#6E6E73]">
                        <span className="font-mono-num text-[#0071E3]">
                          {copy.expLabel}: {teacher.experienceYears} {copy.yearsSuffix}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatLangLabel(teacher.teachingLanguage)}</span>
                      </div>
                      <h3 className="type-headline mt-2 text-[#1D1D1F] transition-colors group-hover:text-[#0071E3]">
                        {teacher.fullName}
                      </h3>
                      <p className="type-caption mt-1 font-medium text-[#1D1D1F]">
                        {teacher.roleTitle}
                      </p>
                      {dir && (
                        <p className="type-footnote mt-1 text-[#6E6E73]">{dir.title[language]}</p>
                      )}
                      <p className="type-caption mt-2 line-clamp-2 text-[#515158]">
                        {teacher.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/[0.06] px-4 py-3 text-[13px] font-medium text-[#0071E3]">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        {copy.profileBtn}
                        {certCount > 0 ? ` (${certCount})` : ''}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

interface TeacherDetailPageProps {
  teacherId: string;
  language: Language;
  certificatesRefresh?: number;
  onLoadedMeta?: (title: string, summary: string) => void;
}

export function TeacherDetailPage({
  teacherId,
  language,
  certificatesRefresh = 0,
  onLoadedMeta,
}: TeacherDetailPageProps) {
  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string; subtitle?: string } | null>(null);
  const copy = UI_COPY[language].teachers;

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setPhotoFailed(false);
      let resolved: TeacherProfile | null = null;
      try {
        resolved = await fetchPublishedTeacherById(teacherId);
      } catch {
        // Fallback to starter faculty
      }
      if (!resolved) {
        resolved = DEFAULT_TEACHERS.find((t) => t.id === teacherId) ?? null;
      }

      let certList: CertificateRecord[] = DEFAULT_CERTIFICATES.filter(
        (c) => c.type === 'teacher' && c.teacherId === teacherId
      );
      try {
        const allCerts = await fetchPublishedCertificates(50);
        if (allCerts.length > 0) {
          certList = allCerts.filter((c) => c.type === 'teacher' && c.teacherId === teacherId);
        }
      } catch {
        // Keep starter certificates
      }

      if (active) {
        setTeacher(resolved);
        setCertificates(certList);
        setLoading(false);
        if (resolved && onLoadedMeta) {
          onLoadedMeta(resolved.fullName, `${resolved.roleTitle}. ${resolved.bio.slice(0, 140)}`);
        }
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [teacherId, certificatesRefresh, onLoadedMeta]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewDoc]);

  if (loading) {
    return (
      <section className="bg-[#F5F5F7] py-12">
        <div className="topex-container">
          <div className="h-80 animate-pulse rounded-[20px] bg-white" />
        </div>
      </section>
    );
  }

  if (!teacher) {
    return (
      <section className="bg-[#F5F5F7] py-16">
        <div className="topex-container max-w-2xl">
          <div className="rounded-[20px] bg-white p-8 text-center ring-1 ring-black/[0.05]">
            <h1 className="type-title-2 text-[#1D1D1F]">{copy.empty}</h1>
            <button
              type="button"
              onClick={() => navigateToRoute('/teachers', language)}
              className="btn-press mt-6 inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#0071E3] px-5 text-[14px] font-medium text-white hover:bg-[#0062C4]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>{copy.backToAll}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const direction = DIRECTIONS.find((d) => d.id === teacher.directionId);
  const portraitSrc =
    teacher.photoUrl && isValidHttpsUrl(teacher.photoUrl) && !photoFailed
      ? teacher.photoUrl
      : getTeacherPortraitFallback(teacher.directionId, teacher.displayOrder || 0);

  return (
    <div className="page-enter bg-white">
      <section className="bg-white py-8 sm:py-12">
        <div className="topex-container">
          <a
            href={buildHref('/teachers', language)}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/teachers', language);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-[14px] font-medium text-[#0071E3] hover:text-[#0062C4]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>{copy.backToAll}</span>
          </a>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-[20px] bg-[#F5F5F7] ring-1 ring-black/[0.05]">
                <img
                  src={portraitSrc}
                  alt={teacher.fullName}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="aspect-[4/4.4] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#6E6E73]">
                <span className="font-mono-num text-[#0071E3]">
                  {copy.expLabel}: {teacher.experienceYears} {copy.yearsSuffix}
                </span>
                <span aria-hidden="true">·</span>
                <span>{formatLangLabel(teacher.teachingLanguage)}</span>
                {direction && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => navigateToRoute(`/programs/${direction.slug}`, language)}
                      className="text-[#1D1D1F] underline decoration-black/20 underline-offset-4 hover:text-[#0071E3]"
                    >
                      {direction.title[language]}
                    </button>
                  </>
                )}
              </div>

              <h1 className="type-large-title mt-2 text-[#1D1D1F]">{teacher.fullName}</h1>
              <p className="mt-2 text-[17px] font-medium text-[#515158]">{teacher.roleTitle}</p>

              <div className="mt-6 rounded-[16px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04]">
                <h2 className="type-caption font-semibold text-[#0071E3]">{copy.bioTitle}</h2>
                <p className="type-body mt-2 whitespace-pre-line text-[#1D1D1F]">{teacher.bio}</p>
              </div>

              {(teacher.diplomaTitle || teacher.diplomaUrl) && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[16px] bg-white p-4 ring-1 ring-black/[0.08]">
                  <div className="flex items-start gap-3">
                    <IconFrame tone="accent" size="md">
                      <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                    </IconFrame>
                    <div>
                      <p className="type-footnote font-medium text-[#0071E3]">{copy.diplomaBtn}</p>
                      <p className="type-callout mt-0.5 font-semibold text-[#1D1D1F]">
                        {teacher.diplomaTitle || teacher.roleTitle}
                      </p>
                    </div>
                  </div>
                  {teacher.diplomaUrl && isValidHttpsUrl(teacher.diplomaUrl) && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewDoc({
                          title: teacher.diplomaTitle || teacher.fullName,
                          url: teacher.diplomaUrl!,
                          subtitle: teacher.fullName,
                        })
                      }
                      className="btn-press inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4]"
                    >
                      <Award className="h-4 w-4" strokeWidth={1.75} />
                      <span>{UI_COPY[language].licenses.openDoc}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.06] bg-[#F5F5F7] py-12 sm:py-16">
        <div className="topex-container space-y-8">
          {(teacher.education || teacher.subjects || teacher.achievements) && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {teacher.education && (
                <article className="rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05]">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0071E3]">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.educationTitle}</span>
                  </div>
                  <p className="type-callout mt-3 text-[#1D1D1F]">{teacher.education}</p>
                </article>
              )}

              {teacher.subjects && (
                <article className="rounded-[16px] bg-white p-6 ring-1 ring-black/[0.05]">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0071E3]">
                    <BookOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.subjectsTitle}</span>
                  </div>
                  <p className="type-callout mt-3 text-[#1D1D1F]">{teacher.subjects}</p>
                </article>
              )}

              {teacher.achievements && (
                <article className="rounded-[16px] bg-[#EFF6FF] p-6 ring-1 ring-[#0071E3]/20">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0071E3]">
                    <Trophy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.achievementsTitle}</span>
                  </div>
                  <p className="type-callout mt-3 text-[#1D1D1F]">{teacher.achievements}</p>
                </article>
              )}
            </div>
          )}

          <div>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="type-title-2 text-[#1D1D1F]">{copy.certificatesTitle}</h2>
              <button
                type="button"
                onClick={() => navigateToRoute('/licenses', language)}
                className="inline-flex min-h-[36px] items-center gap-1.5 self-start text-[13px] font-medium text-[#0071E3] hover:text-[#0062C4] sm:self-auto"
              >
                <span>{UI_COPY[language].licenses.viewAllBtn}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {certificates.length === 0 ? (
              <div className="mt-4 rounded-[16px] bg-white p-6 text-[14px] text-[#515158] ring-1 ring-black/[0.05]">
                {copy.noCertificates}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((cert) => (
                  <article
                    key={cert.id}
                    className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-[16px] bg-white ring-1 ring-black/[0.05]"
                  >
                    {cert.imageUrl && isValidHttpsUrl(cert.imageUrl) && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEEF2]">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                      <div>
                        <p className="font-mono-num text-[12px] font-medium text-[#0071E3]">
                          {cert.issueYear} · {cert.issuer}
                        </p>
                        <h3 className="type-headline mt-1.5 text-[#1D1D1F]">{cert.title}</h3>
                        {cert.description && (
                          <p className="type-caption mt-2 text-[#515158]">{cert.description}</p>
                        )}
                      </div>

                      {cert.imageUrl && isValidHttpsUrl(cert.imageUrl) && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewDoc({
                              title: cert.title,
                              url: cert.imageUrl!,
                              subtitle: `${cert.issuer} · ${cert.issueYear}`,
                            })
                          }
                          className="btn-press mt-4 inline-flex h-10 items-center gap-1.5 self-start rounded-[10px] bg-[#F5F5F7] px-4 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#0071E3] hover:text-white"
                        >
                          <Award className="h-4 w-4" strokeWidth={1.75} />
                          <span>{UI_COPY[language].licenses.openDoc}</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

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
              <div>
                {previewDoc.subtitle && (
                  <p className="type-caption font-medium text-[#0071E3]">{previewDoc.subtitle}</p>
                )}
                <h3 className="type-headline mt-0.5 text-[#1D1D1F]">{previewDoc.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center overflow-y-auto bg-[#F5F5F7] p-4 sm:p-6">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto rounded-[12px] bg-white object-contain shadow-sm"
              />
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:underline"
              >
                <span>{UI_COPY[language].licenses.openDoc}</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
