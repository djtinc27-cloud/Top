import type { Language } from '@/src/types';

export type AppRoute =
  | { page: 'home' }
  | { page: 'programs' }
  | { page: 'program-detail'; slug: string }
  | { page: 'german' }
  | { page: 'news'; articleId?: string }
  | { page: 'teachers' }
  | { page: 'teacher-detail'; teacherId: string }
  | { page: 'licenses' }
  | { page: 'campuses' }
  | { page: 'apply' }
  | { page: 'admin' };

export function getBasePrefix(): string {
  const envBase = import.meta.env.BASE_URL;
  if (typeof envBase === 'string' && envBase.startsWith('/') && envBase.length > 1) {
    return envBase.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined') {
    const p = window.location.pathname;
    if (p === '/Top' || p.startsWith('/Top/')) {
      return '/Top';
    }
  }
  return '';
}

export function stripBasePrefix(pathname: string): string {
  const prefix = getBasePrefix();
  let clean = pathname || '/';
  if (prefix && clean.startsWith(prefix)) {
    clean = clean.slice(prefix.length) || '/';
  }
  clean = clean.replace(/\/index\.html$/i, '/');
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  return clean;
}

export function parseRoute(pathname: string): AppRoute {
  const clean = stripBasePrefix(pathname);
  if (clean === '/' || clean === '') return { page: 'home' };
  if (clean === '/programs') return { page: 'programs' };
  if (clean.startsWith('/programs/')) {
    const slug = decodeURIComponent(clean.slice('/programs/'.length));
    if (slug) return { page: 'program-detail', slug };
    return { page: 'programs' };
  }
  if (clean === '/german-texnikum') return { page: 'german' };
  if (clean === '/news') return { page: 'news' };
  if (clean.startsWith('/news/')) {
    const articleId = decodeURIComponent(clean.slice('/news/'.length));
    return { page: 'news', articleId: articleId || undefined };
  }
  if (clean === '/teachers') return { page: 'teachers' };
  if (clean.startsWith('/teachers/')) {
    const teacherId = decodeURIComponent(clean.slice('/teachers/'.length));
    if (teacherId) return { page: 'teacher-detail', teacherId };
    return { page: 'teachers' };
  }
  if (clean === '/licenses') return { page: 'licenses' };
  if (clean === '/campuses') return { page: 'campuses' };
  if (clean === '/apply') return { page: 'apply' };
  if (clean === '/admin' || clean === '/admin.html') return { page: 'admin' };
  return { page: 'home' };
}

export function buildHref(routePath: string, lang?: Language): string {
  const prefix = getBasePrefix();
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const fullPath = `${prefix}${normalized === '/' ? '/' : normalized}`;
  if (lang) {
    return `${fullPath}?lang=${lang}`;
  }
  return fullPath;
}

export function detectInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'ru' || qLang === 'uz' || qLang === 'de') {
      return qLang;
    }
    try {
      const saved = window.localStorage.getItem('topex_lang');
      if (saved === 'ru' || saved === 'uz' || saved === 'de') {
        return saved;
      }
    } catch {
      // Ignore storage restriction
    }
  }
  return 'ru';
}

export function navigateToRoute(routePath: string, lang?: Language, hash?: string): void {
  if (typeof window === 'undefined') return;
  const href = buildHref(routePath, lang) + (hash ? `#${hash.replace(/^#/, '')}` : '');
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  if (hash) {
    window.setTimeout(() => {
      const target = document.getElementById(hash.replace(/^#/, ''));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
