import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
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
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998');
  const [directionId, setDirectionId] = useState(preselectedDirectionId || DIRECTIONS[0].id);
  const [studyLanguage, setStudyLanguage] = useState<'ru' | 'uz'>(
    language === 'uz' ? 'uz' : 'ru'
  );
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
            studyLanguage,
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
        studyLanguage,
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
          ? `Arizani yuborib bo‘lmadi. Qo‘ng‘iroq qiling: ${BRAND_INFO.phones[0]}`
          : language === 'de'
          ? `Senden fehlgeschlagen. Bitte rufen Sie an: ${BRAND_INFO.phones[0]}`
          : `Не удалось отправить заявку. Позвоните: ${BRAND_INFO.phones[0]}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="apply"
      className={`border-b border-slate-200 bg-[#F7F8FA] ${fullPage ? 'py-12 lg:py-16' : 'py-16 lg:py-20'}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {fullPage ? (
              <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {copy.title}
              </h1>
            ) : (
              <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {copy.title}
              </h2>
            )}
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {copy.subtitle}
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {language === 'uz'
                    ? 'Kirish imtihoni'
                    : language === 'de'
                    ? 'Aufnahmeprüfung'
                    : 'Вступительный экзамен'}
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {language === 'uz'
                    ? 'Matematika va ona tili (yozma, o‘zbek yoki rus tilida)'
                    : language === 'de'
                    ? 'Mathematik und Muttersprache (schriftlich, Usbekisch/Russisch)'
                    : 'Математика и родной язык (письменно, на узб или рус)'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {language === 'uz'
                    ? 'Natijalar muddati'
                    : language === 'de'
                    ? 'Ergebnisrückmeldung'
                    : 'Срок объявления результатов'}
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {language === 'uz'
                    ? '3 ish kuni ichida'
                    : language === 'de'
                    ? 'Innerhalb von 3 Werktagen'
                    : 'В течение 3 рабочих дней'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {language === 'uz'
                    ? 'Qabul komissiyasi telefonlari'
                    : language === 'de'
                    ? 'Telefonnummern der Zulassungsstelle'
                    : 'Телефоны приёмной комиссии'}
                </dt>
                <dd className="font-mono-num mt-1 font-semibold text-slate-900">
                  {BRAND_INFO.phones.map((p, idx) => (
                    <span key={p}>
                      <a href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-[#1D4ED8]">
                        {p}
                      </a>
                      {idx === 0 && <span className="mx-2 text-slate-400">·</span>}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {copy.successTitle}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {copy.successBody}
                  </p>
                  <p className="font-mono-num mt-3 text-xs text-slate-500">
                    ID: {submittedRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-6 min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                  >
                    {copy.newAppBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-fullname" className="block text-xs font-semibold text-slate-700">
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
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="app-phone" className="block text-xs font-semibold text-slate-700">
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
                        className="font-mono-num mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-direction" className="block text-xs font-semibold text-slate-700">
                        {copy.directionLabel}
                      </label>
                      <select
                        id="app-direction"
                        value={directionId}
                        onChange={(e) => setDirectionId(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                      >
                        {DIRECTIONS.map((dir) => (
                          <option key={dir.id} value={dir.id}>
                            {dir.code}. {dir.title[language]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="app-branch" className="block text-xs font-semibold text-slate-700">
                        {copy.branchLabel}
                      </label>
                      <select
                        id="app-branch"
                        value={branchId}
                        onChange={(e) => setBranchId(e.target.value as Branch['id'])}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name[language]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      {copy.languageLabel}
                    </span>
                    <div className="mt-2 flex gap-3">
                      {(['ru', 'uz'] as const).map((langOpt) => (
                        <button
                          key={langOpt}
                          type="button"
                          onClick={() => setStudyLanguage(langOpt)}
                          className={`min-h-[42px] flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                            studyLanguage === langOpt
                              ? 'border-[#1D4ED8] bg-[#1D4ED8]/5 text-[#1D4ED8]'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {langOpt === 'ru' ? 'Русский' : 'O‘zbekcha'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                    />
                    <span>{copy.consentLabel}</span>
                  </label>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[46px] w-full rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-60"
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
