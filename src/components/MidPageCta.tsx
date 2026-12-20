import { useState, type FormEvent } from 'react';
import { CheckCircle2, PhoneCall, Send } from 'lucide-react';
import { BRAND_INFO, DIRECTIONS, UI_COPY } from '@/src/data/topexData';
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
import type { Language } from '@/src/types';

interface MidPageCtaProps {
  language: Language;
  preselectedDirectionId?: string;
}

export function MidPageCta({ language, preselectedDirectionId }: MidPageCtaProps) {
  const copy = UI_COPY[language].midCta;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998');
  const [directionId, setDirectionId] = useState(preselectedDirectionId || DIRECTIONS[0].id);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cooldown = checkCooldown('application-submit');
    if (!cooldown.allowed) {
      setError(`${UI_COPY[language].form.cooldownMsg} ${cooldown.waitSeconds}s`);
      return;
    }

    const cleanName = sanitizeSingleLine(name, BLUEPRINT_LIMITS.appNameMax);
    if (cleanName.length < 2) {
      setError(
        language === 'uz'
          ? 'Ismingizni kiriting (kamida 2 ta belgi).'
          : language === 'de'
          ? 'Bitte geben Sie Ihren Namen ein.'
          : 'Укажите имя (минимум 2 символа).'
      );
      return;
    }

    const normPhone = normalizeUzPhone(phone);
    if (!isValidUzPhone(normPhone)) {
      setError(
        language === 'uz'
          ? 'Raqamni +998901234567 formatida kiriting.'
          : language === 'de'
          ? 'Format: +998901234567'
          : 'Введите номер в формате +998901234567.'
      );
      return;
    }

    // Call center clarifies study language; send valid default to preserve Firestore rules
    const defaultStudyLanguage: 'ru' | 'uz' = language === 'uz' ? 'uz' : 'ru';

    setSubmitting(true);
    try {
      const selectedDir = DIRECTIONS.find((d) => d.id === directionId);
      try {
        await fetch(resolveApiEndpoint('/api/apply'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: cleanName,
            phone: normPhone,
            directionTitle: selectedDir ? selectedDir.title.ru : directionId,
            studyLanguage: defaultStudyLanguage,
            branchName: 'Чиланзар (Главный)',
            consent: true,
            website_url: '',
          }),
        });
      } catch {
        // Ignore network issue and persist in Firestore
      }

      await submitAdmissionApplication({
        fullName: cleanName,
        phone: normPhone,
        directionId,
        studyLanguage: defaultStudyLanguage,
        branchId: 'chilonzor',
        consent: true,
      });

      markCooldown('application-submit', APPLICATION_COOLDOWN_MS);
      setDone(true);
      setName('');
      setPhone('+998');
    } catch {
      setError(
        language === 'uz'
          ? 'Yuborib bo‘lmadi. «Qo‘ng‘iroq» tugmasidan foydalaning.'
          : language === 'de'
          ? 'Senden fehlgeschlagen. Bitte nutzen Sie „Anrufen“.'
          : 'Не удалось отправить заявку. Нажмите «Позвонить».'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-b border-slate-200 bg-[#0F172A] py-12 text-white lg:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {copy.kicker}
            </p>
            <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{copy.subtitle}</p>
            <div className="mt-5">
              <a
                href={`tel:${BRAND_INFO.phones[0].replace(/\s+/g, '')}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition-colors hover:border-amber-400 hover:text-amber-300"
              >
                <PhoneCall className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>{copy.callBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6">
              {done ? (
                <div className="flex items-center gap-3 py-3 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <p className="text-sm font-medium text-white">{copy.success}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_COPY[language].form.namePlaceholder}
                    className="min-h-[44px] rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(normalizeUzPhone(e.target.value))}
                    placeholder="+998901234567"
                    className="font-mono-num min-h-[44px] rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <select
                    value={directionId}
                    onChange={(e) => setDirectionId(e.target.value)}
                    className="sm:col-span-2 min-h-[44px] rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-sm text-white focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {DIRECTIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.code}. {d.title[language]}
                      </option>
                    ))}
                  </select>

                  {error && (
                    <p className="sm:col-span-2 text-xs font-medium text-amber-300">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="sm:col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? UI_COPY[language].form.submitting : copy.submitBtn}</span>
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
