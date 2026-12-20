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
      className={`border-b border-slate-200 bg-white ${
        fullPage ? 'py-12 sm:py-16' : 'py-14 sm:py-16 lg:py-20'
      }`}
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

          {!fullPage && (
            <a
              href={buildHref('/teachers', language)}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/teachers', language);
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>{copy.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {fullPage && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedDirectionFilter('all')}
              className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedDirectionFilter === 'all'
                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {UI_COPY[language].directions.filters.all}
            </button>
            {DIRECTIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDirectionFilter(d.id)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedDirectionFilter === d.id
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {d.title[language]}
              </button>
            ))}
          </div>
        )}

        {loading && teachers.length === 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : visibleTeachers.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F7F8FA] p-8 text-sm text-slate-600">
            {copy.empty}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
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
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] transition-colors hover:border-[#1D4ED8]/50"
                >
                  <div>
                    <div className="aspect-[4/4.2] w-full overflow-hidden border-b border-slate-200 bg-slate-200">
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

                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-500">
                        <span className="font-mono-num text-[#1D4ED8]">
                          {copy.expLabel}: {teacher.experienceYears} {copy.yearsSuffix}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatLangLabel(teacher.teachingLanguage)}</span>
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-bold leading-snug text-slate-950 transition-colors group-hover:text-[#1D4ED8]">
                        {teacher.fullName}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {teacher.roleTitle}
                      </p>
                      {dir && (
                        <p className="mt-1 text-xs text-slate-500">{dir.title[language]}</p>
                      )}
                      <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-600">
                        {teacher.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-[#1D4ED8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {copy.profileBtn}
                        {certCount > 0 ? ` (${certCount})` : ''}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
      <section className="bg-[#F7F8FA] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="h-72 animate-pulse rounded-xl bg-slate-200" />
        </div>
      </section>
    );
  }

  if (!teacher) {
    return (
      <section className="bg-[#F7F8FA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              {copy.empty}
            </h1>
            <button
              type="button"
              onClick={() => navigateToRoute('/teachers', language)}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" />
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
    <div className="page-enter bg-[#F7F8FA]">
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <a
            href={buildHref('/teachers', language)}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/teachers', language);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{copy.backToAll}</span>
          </a>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src={portraitSrc}
                  alt={teacher.fullName}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                <span className="font-mono-num">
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
                      className="underline decoration-blue-300 underline-offset-2 hover:text-[#1E40AF]"
                    >
                      {direction.title[language]}
                    </button>
                  </>
                )}
              </div>

              <h1 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {teacher.fullName}
              </h1>
              <p className="mt-2 text-base font-semibold text-slate-700">
                {teacher.roleTitle}
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6">
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                  {copy.bioTitle}
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-800 sm:text-base">
                  {teacher.bio}
                </p>
              </div>

              {(teacher.diplomaTitle || teacher.diplomaUrl) && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/60 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <p className="text-xs font-semibold text-[#1D4ED8]">{copy.diplomaBtn}</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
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
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                    >
                      <Award className="h-4 w-4" />
                      <span>{UI_COPY[language].licenses.openDoc}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Profile Details */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {(teacher.education || teacher.subjects || teacher.achievements) && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {teacher.education && (
                <article className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.educationTitle}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-800">
                    {teacher.education}
                  </p>
                </article>
              )}

              {teacher.subjects && (
                <article className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.subjectsTitle}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-800">
                    {teacher.subjects}
                  </p>
                </article>
              )}

              {teacher.achievements && (
                <article className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.achievementsTitle}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-800">
                    {teacher.achievements}
                  </p>
                </article>
              )}
            </div>
          )}

          {/* Linked Teacher Certificates */}
          <div>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                {copy.certificatesTitle}
              </h2>
              <button
                type="button"
                onClick={() => navigateToRoute('/licenses', language)}
                className="inline-flex min-h-[38px] items-center gap-1.5 self-start text-xs font-semibold text-[#1D4ED8] hover:underline sm:self-auto"
              >
                <span>{UI_COPY[language].licenses.viewAllBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {certificates.length === 0 ? (
              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                {copy.noCertificates}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    {cert.imageUrl && isValidHttpsUrl(cert.imageUrl) && (
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="font-mono-num text-xs font-semibold text-[#1D4ED8]">
                          {cert.issueYear} · {cert.issuer}
                        </p>
                        <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-slate-950">
                          {cert.title}
                        </h3>
                        {cert.description && (
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            {cert.description}
                          </p>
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
                          className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          <Award className="h-3.5 w-3.5 text-[#1D4ED8]" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                {previewDoc.subtitle && (
                  <p className="text-xs font-medium text-[#1D4ED8]">{previewDoc.subtitle}</p>
                )}
                <h3 className="font-display text-base font-bold text-slate-950">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center overflow-y-auto bg-slate-100 p-5">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto rounded-lg border border-slate-200 bg-white object-contain"
              />
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                <span>{UI_COPY[language].licenses.openDoc}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
