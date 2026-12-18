import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, ExternalLink, GraduationCap, X } from 'lucide-react';
import {
  DEFAULT_TEACHERS,
  DIRECTIONS,
  getTeacherPortraitFallback,
  UI_COPY,
} from '@/src/data/topexData';
import { fetchPublishedTeachers } from '@/src/services/firebase';
import { isValidHttpsUrl } from '@/src/security/validation';
import { buildHref, navigateToRoute } from '@/src/utils/router';
import type { Language, TeacherProfile } from '@/src/types';

interface TeachersSectionProps {
  language: Language;
  fullPage?: boolean;
  refreshSignal?: number;
}

export function TeachersSection({
  language,
  fullPage = false,
  refreshSignal = 0,
}: TeachersSectionProps) {
  const [teachers, setTeachers] = useState<TeacherProfile[]>(DEFAULT_TEACHERS);
  const [loading, setLoading] = useState(true);
  const [selectedDirectionFilter, setSelectedDirectionFilter] = useState<string>('all');
  const [activeDiplomaTeacher, setActiveDiplomaTeacher] = useState<TeacherProfile | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [failedDiplomaImgs, setFailedDiplomaImgs] = useState<Record<string, boolean>>({});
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
        // Keep curated starter faculty fallback when collection is empty or offline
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
    if (!activeDiplomaTeacher) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDiplomaTeacher(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDiplomaTeacher]);

  const visibleTeachers = useMemo(() => {
    const filtered =
      selectedDirectionFilter === 'all'
        ? teachers
        : teachers.filter((t) => t.directionId === selectedDirectionFilter);
    return fullPage ? filtered : filtered.slice(0, 4);
  }, [teachers, selectedDirectionFilter, fullPage]);

  const langLabel = (code: TeacherProfile['teachingLanguage']): string => {
    if (code === 'uz') return 'O‘ZB';
    if (code === 'ru') return 'RUS';
    if (code === 'de') return 'DE / RUS';
    return 'UZB / RUS';
  };

  return (
    <section
      id="teachers"
      className={`border-b border-slate-200 bg-white ${fullPage ? 'py-12 lg:py-16' : 'py-16 lg:py-20'}`}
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
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTeachers.map((teacher, idx) => {
              const dir = DIRECTIONS.find((d) => d.id === teacher.directionId);
              const useCustomUrl =
                Boolean(teacher.photoUrl) &&
                isValidHttpsUrl(teacher.photoUrl || '') &&
                !failedPhotos[teacher.id];
              const imgSrc = useCustomUrl
                ? teacher.photoUrl!
                : getTeacherPortraitFallback(teacher.directionId, idx);

              return (
                <article
                  key={teacher.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] transition-colors hover:border-slate-300"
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
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-500">
                        <span className="font-mono-num text-[#1D4ED8]">
                          {copy.expLabel}: {teacher.experienceYears} {copy.yearsSuffix}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{langLabel(teacher.teachingLanguage)}</span>
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-bold leading-snug text-slate-950">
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

                  {(teacher.diplomaTitle || teacher.diplomaUrl) && (
                    <div className="border-t border-slate-200 bg-white px-5 py-3">
                      <button
                        type="button"
                        onClick={() => setActiveDiplomaTeacher(teacher)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                      >
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{copy.diplomaBtn}</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Verified Diploma / Qualification Modal */}
      {activeDiplomaTeacher && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDiplomaTeacher.fullName}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setActiveDiplomaTeacher(null)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  {activeDiplomaTeacher.roleTitle}
                </p>
                <h3 className="font-display mt-0.5 text-lg font-bold text-slate-950">
                  {activeDiplomaTeacher.fullName}
                </h3>
                {activeDiplomaTeacher.diplomaTitle && (
                  <p className="mt-1 text-xs text-slate-600">
                    {activeDiplomaTeacher.diplomaTitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveDiplomaTeacher(null)}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
              {activeDiplomaTeacher.diplomaUrl &&
              isValidHttpsUrl(activeDiplomaTeacher.diplomaUrl) &&
              !failedDiplomaImgs[activeDiplomaTeacher.id] ? (
                <div className="flex flex-col items-center">
                  <img
                    src={activeDiplomaTeacher.diplomaUrl}
                    alt={activeDiplomaTeacher.diplomaTitle || activeDiplomaTeacher.fullName}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedDiplomaImgs((prev) => ({
                        ...prev,
                        [activeDiplomaTeacher.id]: true,
                      }))
                    }
                    className="max-h-[54vh] w-auto rounded-lg border border-slate-200 bg-white object-contain"
                  />
                  <a
                    href={activeDiplomaTeacher.diplomaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                  >
                    <span>
                      {language === 'uz'
                        ? 'Asl hujjatni ochish'
                        : language === 'de'
                        ? 'Originaldokument öffnen'
                        : 'Открыть оригинал документа'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
                  <GraduationCap className="mx-auto h-8 w-8 text-[#1D4ED8]" />
                  <p className="mt-3 text-sm font-semibold text-slate-900">
                    {activeDiplomaTeacher.diplomaTitle || activeDiplomaTeacher.roleTitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {activeDiplomaTeacher.bio}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
