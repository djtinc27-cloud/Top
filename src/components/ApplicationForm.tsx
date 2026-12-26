import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { BRANCHES, BRAND_INFO, DIRECTIONS, UI_COPY } from '@/src/data/topexData';
import { submitAdmissionApplication } from '@/src/services/firebase';
import {
  APPLICATION_COOLDOWN_MS,
  BLUEPRINT_LIMITS,
  checkCooldown,
  isValidUzPhone,
  markCooldown,
  normalizeUzPhone,
  resolveApiEndpoint,
  sanitizeSingleLine,
} from '@/src/security/validation';
import type { Branch, Language } from '@/src/types';

interface ApplicationFormProps {
  language: Language;
  preselectedDirectionId?: string;
  preselectedBranchId?: Branch['id'];
  fullPage?: boolean;
}

function formatWaitTime(seconds: number, language: Language): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (language === 'uz') return `${mins} daq ${secs} son.`;
  if (language === 'de') return `${mins} Min. ${secs} Sek.`;
  return `${mins} мин ${secs} сек.`;
}

export function ApplicationForm({
  language,
  preselectedDirectionId,
  preselectedBranchId,
  fullPage = false,
}: ApplicationFormProps) {
  const copy = UI_COPY[language].form;
  const nav = UI_COPY[language].nav;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998');
  const [directionId, setDirectionId] = useState(preselectedDirectionId || DIRECTIONS[0].id);
  const [branchId, setBranchId] = useState<Branch['id']>(preselectedBranchId || 'chilonzor');
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedDirectionId) {
      setDirectionId(preselectedDirectionId);
    }
  }, [preselectedDirectionId]);

  useEffect(() => {
    if (preselectedBranchId) {
      setBranchId(preselectedBranchId);
    }
  }, [preselectedBranchId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim() !== '') {
      setSubmittedRef('OK');
      return;
    }

    const cooldown = checkCooldown('application-submit');
    if (!cooldown.allowed) {
      setErrorMsg(`${copy.cooldownMsg} ${formatWaitTime(cooldown.waitSeconds, language)}`);
      return;
    }

    const cleanName = sanitizeSingleLine(fullName, BLUEPRINT_LIMITS.appNameMax);
    if (cleanName.length < BLUEPRINT_LIMITS.appNameMin) {
      setErrorMsg(
        language === 'uz'
          ? 'To‘g‘ri ism-familiya kiriting (kamida 2 ta belgi).'
          : language === 'de'
          ? 'Bitte geben Sie einen gültigen Namen ein (mind. 2 Zeichen).'
          : 'Укажите корректное имя (минимум 2 символа).'
      );
      return;
    }

    const normalizedPhone = normalizeUzPhone(phone);
    if (!isValidUzPhone(normalizedPhone)) {
      setErrorMsg(
        language === 'uz'
          ? 'Telefon raqamini +998901234567 formatida kiriting.'
          : language === 'de'
          ? 'Bitte geben Sie eine gültige Telefonnummer im Format +998901234567 ein.'
          : 'Введите номер в формате +998901234567 (9 цифр после +998).'
      );
      return;
    }

    if (!consent) {
      setErrorMsg(
        language === 'uz'
          ? 'Shaxsiy ma’lumotlarni qayta ishlashga rozilik bering.'
          : language === 'de'
          ? 'Bitte stimmen Sie der Datenverarbeitung zu.'
          : 'Подтвердите согласие на обработку данных.'
      );
      return;
    }

    // Call center clarifies final study language; send valid default to preserve Firestore rules
    const defaultStudyLanguage: 'ru' | 'uz' = language === 'uz' ? 'uz' : 'ru';

    setSubmitting(true);
    try {
      const selectedDir = DIRECTIONS.find((d) => d.id === directionId);
      const selectedBranch = BRANCHES.find((b) => b.id === branchId);

      let rateLimitedWaitSeconds: number | null = null;
      const applyEndpoint = resolveApiEndpoint('/api/apply');
      try {
        const apiRes = await fetch(applyEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: cleanName,
            phone: normalizedPhone,
            directionTitle: selectedDir ? selectedDir.title.ru : directionId,
            studyLanguage: defaultStudyLanguage,
            branchName: selectedBranch ? selectedBranch.name.ru : branchId,
            consent,
            website_url: honeypot,
          }),
        });

        if (apiRes.status === 429) {
          const rateData = (await apiRes.json()) as { waitSeconds?: number };
          rateLimitedWaitSeconds =
            typeof rateData.waitSeconds === 'number' ? rateData.waitSeconds : 300;
        }
      } catch {
        // Fallback: still save application into Firebase Firestore
      }

      if (rateLimitedWaitSeconds !== null) {
        markCooldown('application-submit', rateLimitedWaitSeconds * 1000);
        setErrorMsg(`${copy.cooldownMsg} ${formatWaitTime(rateLimitedWaitSeconds, language)}`);
        return;
      }

      const id = await submitAdmissionApplication({
        fullName: cleanName,
        phone: normalizedPhone,
        directionId,
        studyLanguage: defaultStudyLanguage,
        branchId,
        consent,
      });

      markCooldown('application-submit', APPLICATION_COOLDOWN_MS);
      setSubmittedRef(id);
      setFullName('');
      setPhone('+998');
    } catch {
      setErrorMsg(
        language === 'uz'
          ? 'Arizani yuborib bo‘lmadi. Qayta urinib ko‘ring yoki «Qo‘ng‘iroq» tugmasini bosing.'
          : language === 'de'
          ? 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder nutzen Sie „Anrufen“.'
          : 'Не удалось отправить заявку. Повторите попытку или нажмите кнопку «Позвонить».'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="apply"
      className={`border-t border-black/[0.06] bg-white ${fullPage ? 'py-10 sm:py-16 lg:py-20' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="topex-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            {fullPage ? (
              <h1 className="type-large-title text-[#1D1D1F]">{copy.title}</h1>
            ) : (
              <h2 className="type-title-1 text-[#1D1D1F]">{copy.title}</h2>
            )}
            <p className="type-body max-w-md text-[#515158]">{copy.subtitle}</p>

            <dl className="mt-2 grid w-full max-w-md grid-cols-1 gap-4 border-t border-black/[0.08] pt-4 sm:grid-cols-2">
              <div>
                <dt className="type-footnote text-[#6E6E73]">
                  {language === 'uz'
                    ? 'Kirish imtihoni'
                    : language === 'de'
                    ? 'Aufnahmeprüfung'
                    : 'Вступительный экзамен'}
                </dt>
                <dd className="type-callout mt-1 font-medium text-[#1D1D1F]">
                  {language === 'uz'
                    ? 'Matematika va ona tili (yozma)'
                    : language === 'de'
                    ? 'Mathematik und Muttersprache'
                    : 'Математика и родной язык (письменно)'}
                </dd>
              </div>
              <div>
                <dt className="type-footnote text-[#6E6E73]">
                  {language === 'uz'
                    ? 'Natijalar muddati'
                    : language === 'de'
                    ? 'Ergebnisrückmeldung'
                    : 'Срок объявления результатов'}
                </dt>
                <dd className="type-callout mt-1 font-medium text-[#1D1D1F]">
                  {language === 'uz'
                    ? '3 ish kuni ichida'
                    : language === 'de'
                    ? 'Innerhalb von 3 Werktagen'
                    : 'В течение 3 рабочих дней'}
                </dd>
              </div>
            </dl>

            <a
              href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
              className="btn-press mt-2 inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#F5F5F7] px-5 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
            >
              <Phone className="h-4 w-4 text-[#0071E3]" strokeWidth={1.75} aria-hidden="true" />
              <span>{nav.call}</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[20px] bg-[#F5F5F7] p-4 ring-1 ring-black/[0.05] sm:p-8">
              {submittedRef ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6 shrink-0" strokeWidth={1.75} />
                    <h3 className="type-title-2 text-[#1D1D1F]">{copy.successTitle}</h3>
                  </div>
                  <p className="type-body mt-3 text-[#515158]">{copy.successBody}</p>
                  <p className="font-mono-num mt-3 text-[12px] text-[#6E6E73]">
                    ID: {submittedRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="btn-press mt-6 h-11 rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#ECEEF2]"
                  >
                    {copy.newAppBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_url">Website</label>
                    <input
                      id="website_url"
                      name="website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-fullname" className="type-caption block font-medium text-[#1D1D1F]">
                        {copy.nameLabel}
                      </label>
                      <input
                        id="app-fullname"
                        type="text"
                        required
                        maxLength={BLUEPRINT_LIMITS.appNameMax}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={copy.namePlaceholder}
                        className="mt-1.5 h-12 w-full rounded-[12px] border border-black/[0.12] bg-white px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="app-phone" className="type-caption block font-medium text-[#1D1D1F]">
                        {copy.phoneLabel}
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        required
                        inputMode="tel"
                        maxLength={16}
                        value={phone}
                        onChange={(e) => setPhone(normalizeUzPhone(e.target.value))}
                        placeholder="+998901234567"
                        className="font-mono-num mt-1.5 h-12 w-full rounded-[12px] border border-black/[0.12] bg-white px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-direction" className="type-caption block font-medium text-[#1D1D1F]">
                        {copy.directionLabel}
                      </label>
                      <select
                        id="app-direction"
                        value={directionId}
                        onChange={(e) => setDirectionId(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-[12px] border border-black/[0.12] bg-white px-4 text-[14px] text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                      >
                        {DIRECTIONS.map((dir) => (
                          <option key={dir.id} value={dir.id}>
                            {dir.code}. {dir.title[language]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="app-branch" className="type-caption block font-medium text-[#1D1D1F]">
                        {copy.branchLabel}
                      </label>
                      <select
                        id="app-branch"
                        value={branchId}
                        onChange={(e) => setBranchId(e.target.value as Branch['id'])}
                        className="mt-1.5 h-12 w-full rounded-[12px] border border-black/[0.12] bg-white px-4 text-[14px] text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name[language]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-snug text-[#515158]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-black/20 text-[#0071E3] focus:ring-[#0071E3]"
                    />
                    <span>{copy.consentLabel}</span>
                  </label>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-[12px] bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700 ring-1 ring-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-press h-12 w-full rounded-[12px] bg-[#0071E3] px-6 text-[15px] font-medium text-white hover:bg-[#0062C4] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? copy.submitting : copy.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
