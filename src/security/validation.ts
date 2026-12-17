import type { NewsCategory } from '@/src/types';

export const ROOT_ADMIN_EMAIL = 'djtinc27@gmail.com' as const;
export const KNOWN_STAFF_EMAILS = ['admin@topex.uz', 'doriush@topex.uz'] as const;

export const BLUEPRINT_LIMITS = {
  newsTitleMin: 3,
  newsTitleMax: 160,
  newsSummaryMin: 10,
  newsSummaryMax: 400,
  newsContentMin: 20,
  newsContentMax: 8000,
  newsImageUrlMax: 500,
  roleNoteMax: 160,
  appNameMin: 2,
  appNameMax: 100,
  chatMessageMax: 500,
} as const;

export const APPLICATION_COOLDOWN_MS = 5 * 60 * 1000;

export const NEWS_CATEGORIES: readonly NewsCategory[] = [
  'Набор',
  'Олимпиады',
  'Партнёры',
  'Кампус',
];

export function sanitizePlainText(input: string, maxLength: number): string {
  if (typeof input !== 'string') return '';
  const cleaned = input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, (ch) => (ch === '<' ? '‹' : '›'))
    .trim();
  return cleaned.slice(0, maxLength);
}

export function sanitizeSingleLine(input: string, maxLength: number): string {
  return sanitizePlainText(input, maxLength).replace(/[\r\n]+/g, ' ').trim();
}

export function isValidHttpsUrl(url: string): boolean {
  if (!url) return true;
  if (url.length > BLUEPRINT_LIMITS.newsImageUrlMax) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeUzPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('998')) {
    return `+${digits.slice(0, 12)}`;
  }
  if (digits.length <= 9) {
    return `+998${digits}`;
  }
  return `+${digits.slice(0, 12)}`;
}

export function isValidUzPhone(phone: string): boolean {
  return /^\+998[0-9]{9}$/.test(phone);
}

export function isRootAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === ROOT_ADMIN_EMAIL;
}

export function isValidAdminEmail(email: string): boolean {
  const clean = email.trim().toLowerCase();
  if (clean.length < 5 || clean.length > 120) return false;
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(clean);
}

export function validateNewsInput(input: {
  title: string;
  summary: string;
  content: string;
  category: NewsCategory;
  imageUrl: string;
}): string | null {
  const title = sanitizeSingleLine(input.title, BLUEPRINT_LIMITS.newsTitleMax + 1);
  if (title.length < BLUEPRINT_LIMITS.newsTitleMin || title.length > BLUEPRINT_LIMITS.newsTitleMax) {
    return `Заголовок должен содержать от ${BLUEPRINT_LIMITS.newsTitleMin} до ${BLUEPRINT_LIMITS.newsTitleMax} символов.`;
  }

  const summary = sanitizePlainText(input.summary, BLUEPRINT_LIMITS.newsSummaryMax + 1);
  if (summary.length < BLUEPRINT_LIMITS.newsSummaryMin || summary.length > BLUEPRINT_LIMITS.newsSummaryMax) {
    return `Краткий анонс должен содержать от ${BLUEPRINT_LIMITS.newsSummaryMin} до ${BLUEPRINT_LIMITS.newsSummaryMax} символов.`;
  }

  const content = sanitizePlainText(input.content, BLUEPRINT_LIMITS.newsContentMax + 1);
  if (content.length < BLUEPRINT_LIMITS.newsContentMin || content.length > BLUEPRINT_LIMITS.newsContentMax) {
    return `Полный текст должен содержать от ${BLUEPRINT_LIMITS.newsContentMin} до ${BLUEPRINT_LIMITS.newsContentMax} символов.`;
  }

  if (!NEWS_CATEGORIES.includes(input.category)) {
    return 'Выберите корректную категорию новости.';
  }

  const trimmedUrl = input.imageUrl.trim();
  if (trimmedUrl && !isValidHttpsUrl(trimmedUrl)) {
    return 'Ссылка на изображение должна начинаться с https:// и быть короче 500 символов.';
  }

  return null;
}

const memoryCooldownMap = new Map<string, number>();

export function checkCooldown(actionKey: string): { allowed: boolean; waitSeconds: number } {
  const now = Date.now();
  let nextAllowed = memoryCooldownMap.get(actionKey) ?? 0;

  try {
    const stored = window.localStorage.getItem(`cooldown_${actionKey}`);
    if (stored) {
      const parsed = Number(stored);
      if (Number.isFinite(parsed) && parsed > nextAllowed) {
        nextAllowed = parsed;
      }
    }
  } catch {
    // Ignore storage restriction
  }

  if (now < nextAllowed) {
    return {
      allowed: false,
      waitSeconds: Math.ceil((nextAllowed - now) / 1000),
    };
  }
  return { allowed: true, waitSeconds: 0 };
}

export function markCooldown(actionKey: string, cooldownMs: number): void {
  const nextAllowed = Date.now() + cooldownMs;
  memoryCooldownMap.set(actionKey, nextAllowed);
  try {
    window.localStorage.setItem(`cooldown_${actionKey}`, String(nextAllowed));
  } catch {
    // Ignore storage restriction
  }
}

export function hasExpressApiBackend(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  if (host.endsWith('.github.io') || window.location.protocol === 'file:') {
    return false;
  }
  return true;
}

export const DEFAULT_WORKER_PROXY_URL = 'https://topex.djtinc27.workers.dev';

export function getExternalProxyBaseUrl(): string | null {
  const raw = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return raw.replace(/\/+$/, '');
      }
    } catch {
      return null;
    }
  }
  if (!hasExpressApiBackend()) {
    return DEFAULT_WORKER_PROXY_URL;
  }
  return null;
}

export function resolveApiEndpoint(apiPath: '/api/chat' | '/api/apply'): string {
  const externalBase = getExternalProxyBaseUrl();
  if (externalBase) {
    return `${externalBase}${apiPath}`;
  }
  return apiPath;
}
