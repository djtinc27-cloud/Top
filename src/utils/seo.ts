import { BRANCHES, BRAND_INFO, DIRECTIONS } from '@/src/data/topexData';
import type { AppRoute } from '@/src/utils/router';
import type { Language } from '@/src/types';

interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

function getPageMeta(
  route: AppRoute,
  lang: Language,
  articleTitle?: string,
  articleSummary?: string
): PageMeta {
  if (route.page === 'program-detail') {
    const dir = DIRECTIONS.find((d) => d.slug === route.slug || d.id === route.slug);
    if (dir) {
      const titleSuffix =
        lang === 'uz'
          ? 'Topex Texnikum — 2 yillik kunduzgi ta’lim'
          : lang === 'de'
          ? 'Topex Texnikum — 2-jähriges Studium'
          : 'Topex Texnikum — 2 года очно, гос. диплом';
      return {
        title: `${dir.title[lang]} | ${titleSuffix}`,
        description: `${dir.summary[lang]} ${dir.outcome[lang]}.`,
        canonicalPath: `/programs/${dir.slug}`,
      };
    }
  }

  if (route.page === 'programs') {
    return {
      title:
        lang === 'uz'
          ? '8 ta ta’lim yo‘nalishi — Topex Texnikum Toshkent'
          : lang === 'de'
          ? '8 Ausbildungsprogramme — Topex Texnikum Taschkent'
          : '8 направлений обучения — Topex Texnikum Ташкент',
      description:
        lang === 'uz'
          ? 'Dasturlash, dizayn, ma’lumotlar tahlili, marketing, bank ishi, mehmonxona boshqaruvi va laboratoriya yo‘nalishlari.'
          : lang === 'de'
          ? 'Alle 8 staatlich lizenzierten Fachrichtungen in Taschkent: IT, Design, Wirtschaft, Hotellerie und Labortechnik.'
          : 'Все 8 лицензированных направлений Topex Texnikum в Ташкенте: IT, дизайн, бизнес, отели и лаборатории.',
      canonicalPath: '/programs',
    };
  }

  if (route.page === 'german') {
    return {
      title:
        lang === 'uz'
          ? 'Topex Germaniya texnikumi (Yunusobod) — xalqaro ta’lim treki'
          : lang === 'de'
          ? 'Deutsches Technikum Taschkent (Yunusabad) — Topex Texnikum'
          : 'Германский техникум Topex (Юнусабад) — приоритетная программа',
      description:
        lang === 'uz'
          ? 'Yunusobod, Bog‘ishamol 276 da THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule va telc standartlari.'
          : lang === 'de'
          ? 'Schwerpunktprogramm in Yunusabad (Bogishamol 276) mit THD Deggendorf, Bildungswerk, BFS, vhs und telc.'
          : 'Приоритетный трек на Юнусабаде (Богишамол, 276) по стандартам THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule и telc.',
      canonicalPath: '/german-texnikum',
    };
  }

  if (route.page === 'teachers') {
    return {
      title:
        lang === 'uz'
          ? 'Ustozlar tarkibi va diplomlar — Topex Texnikum'
          : lang === 'de'
          ? 'Lehrkräfte & Diplome — Topex Texnikum Taschkent'
          : 'Преподаватели и дипломы квалификации — Topex Texnikum',
      description:
        lang === 'uz'
          ? '50+ amaliyotchi o‘qituvchilar, ularning tajribasi va tasdiqlangan malaka diplomlari.'
          : lang === 'de'
          ? 'Über 50 Dozenten aus IT, Chemie, Design und Wirtschaft mit verifizierten Qualifikationsnachweisen.'
          : 'Более 50 преподавателей-практиков с подтверждёнными дипломами и сертификатами.',
      canonicalPath: '/teachers',
    };
  }

  if (route.page === 'teacher-detail') {
    return {
      title: articleTitle
        ? `${articleTitle} — Topex Texnikum`
        : lang === 'uz'
        ? 'Ustoz profili — Topex Texnikum'
        : lang === 'de'
        ? 'Profil der Lehrkraft — Topex Texnikum'
        : 'Профиль преподавателя — Topex Texnikum',
      description:
        articleSummary ||
        (lang === 'uz'
          ? 'Topex Texnikum amaliyotchi o‘qituvchisining tajribasi, diplomi va sertifikatlari.'
          : lang === 'de'
          ? 'Erfahrung, Qualifikation und Zertifikate der Lehrkraft am Topex Texnikum.'
          : 'Биография, образование, модули и подтверждённые сертификаты преподавателя Topex Texnikum.'),
      canonicalPath: `/teachers/${route.teacherId}`,
    };
  }

  if (route.page === 'licenses') {
    return {
      title:
        lang === 'uz'
          ? 'Litsenziyalar va sertifikatlar — Topex Texnikum'
          : lang === 'de'
          ? 'Lizenzen & Zertifikate — Topex Texnikum'
          : 'Лицензии и сертификаты — Topex Texnikum',
      description:
        lang === 'uz'
          ? '8 ta yo‘nalish bo‘yicha davlat litsenziyasi hamda o‘quvchilar va ustozlar sertifikatlari.'
          : lang === 'de'
          ? 'Staatliche Lizenzen für 8 Programme sowie Zertifikate von Studierenden und Lehrkräften.'
          : 'Государственная лицензия на 8 направлений, сертификаты учеников и преподавателей Topex Texnikum.',
      canonicalPath: '/licenses',
    };
  }

  if (route.page === 'campuses') {
    return {
      title:
        lang === 'uz'
          ? 'Toshkentdagi 4 ta filial — Topex Texnikum'
          : lang === 'de'
          ? '4 Standorte in Taschkent — Topex Texnikum'
          : '4 филиала в Ташкенте — Topex Texnikum',
      description:
        lang === 'uz'
          ? 'Chilonzor (bosh filial), Sergeli, Yunusobod (Bog‘ishamol 276) va Germaniya texnikumi manzillari.'
          : lang === 'de'
          ? 'Adressen und Karten aller 4 Standorte: Chilonzor, Sergeli, Yunusabad und Deutsches Technikum.'
          : 'Адреса и интерактивная карта по 4 локациям Topex Texnikum в Ташкенте.',
      canonicalPath: '/campuses',
    };
  }

  if (route.page === 'news') {
    if (route.articleId && articleTitle) {
      return {
        title: `${articleTitle} — Topex Texnikum`,
        description: articleSummary || BRAND_INFO.name,
        canonicalPath: `/news/${route.articleId}`,
      };
    }
    return {
      title:
        lang === 'uz'
          ? 'Yangiliklar va tadbirlar — Topex Texnikum'
          : lang === 'de'
          ? 'Aktuelles & Termine — Topex Texnikum'
          : 'Новости и события — Topex Texnikum',
      description:
        lang === 'uz'
          ? 'Qabul sanalari, olimpiada g‘oliblari va hamkorlik yangiliklari.'
          : lang === 'de'
          ? 'Neuigkeiten zur Studienaufnahme, Wissenschaftsolympiaden und Partnerprogrammen.'
          : 'Публикации приёмной комиссии, итоги олимпиад и события кампусов.',
      canonicalPath: '/news',
    };
  }

  if (route.page === 'apply') {
    return {
      title:
        lang === 'uz'
          ? 'O‘qishga ariza topshirish — Topex Texnikum'
          : lang === 'de'
          ? 'Online-Bewerbung — Topex Texnikum Taschkent'
          : 'Подача заявки на поступление — Topex Texnikum',
      description:
        lang === 'uz'
          ? '2026/2027-o‘quv yili uchun ariza topshiring: 2 500 000 so‘m/oy, yotoqxona 1 000 000 so‘m/oy.'
          : lang === 'de'
          ? 'Bewerben Sie sich für 2026/2027 in unter einer Minute.'
          : 'Подайте заявку на 2026/2027 учебный год: обучение 2 500 000 сум/мес, общежитие 1 000 000 сум/мес.',
      canonicalPath: '/apply',
    };
  }

  if (route.page === 'admin') {
    return {
      title: 'Панель управления — Topex Texnikum',
      description: 'Защищённый портал управления новостями, преподавателями, заявками и правами.',
      canonicalPath: '/admin',
    };
  }

  return {
    title:
      lang === 'uz'
        ? 'Topex Texnikum — Toshkentdagi xususiy oflayn texnikum'
        : lang === 'de'
        ? 'Topex Texnikum — Privates Präsenz-Technikum in Taschkent'
        : 'Topex Texnikum — Офлайн-техникум в Ташкенте',
    description:
      lang === 'uz'
        ? '2022-yildan beri Toshkentdagi xususiy oflayn texnikum: 8 ta yo‘nalish, 2 yil ta’lim, davlat diplomi, 4 ta filial va Germaniya texnikumi.'
        : lang === 'de'
        ? 'Seit 2022 in Taschkent: 8 lizenzierte Berufswege, 2 Jahre Präsenzstudium, staatliches Diplom und Deutsches Technikum.'
        : 'Частный офлайн-техникум в Ташкенте с 2022 года: 8 направлений по гослицензии, 2 года обучения, диплом государственного образца, 4 филиала и Германский техникум.',
    canonicalPath: '/',
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyPageSeo(
  route: AppRoute,
  lang: Language,
  articleTitle?: string,
  articleSummary?: string
): void {
  if (typeof document === 'undefined') return;
  const meta = getPageMeta(route, lang, articleTitle, articleSummary);
  document.title = meta.title;
  document.documentElement.lang = lang;

  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('name', 'robots', route.page === 'admin' ? 'noindex, nofollow' : 'index, follow');

  const origin =
    typeof window !== 'undefined' && window.location.origin.startsWith('http')
      ? window.location.origin
      : 'https://djtinc27-cloud.github.io';
  const base =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/Top' || window.location.pathname.startsWith('/Top/'))
      ? '/Top'
      : '';
  const cleanCanon = `${origin}${base}${meta.canonicalPath}`;

  upsertLink('canonical', cleanCanon);
  (['ru', 'uz', 'de'] as const).forEach((code) => {
    upsertLink('alternate', `${cleanCanon}?lang=${code}`, code);
  });
  upsertLink('alternate', cleanCanon, 'x-default');

  // Structured JSON-LD Schema.org
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: BRAND_INFO.name,
    url: cleanCanon,
    foundingDate: '2022',
    telephone: BRAND_INFO.phones,
    email: BRAND_INFO.email,
    address: BRANCHES.map((b) => ({
      '@type': 'PostalAddress',
      streetAddress: b.address,
      addressLocality: 'Tashkent',
      addressCountry: 'UZ',
    })),
  };

  let payload: unknown = orgJsonLd;
  if (route.page === 'program-detail') {
    const dir = DIRECTIONS.find((d) => d.slug === route.slug || d.id === route.slug);
    if (dir) {
      payload = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: dir.title[lang],
        description: dir.summary[lang],
        provider: {
          '@type': 'EducationalOrganization',
          name: BRAND_INFO.name,
        },
      };
    }
  }

  let scriptEl = document.getElementById('topex-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'topex-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(payload);
}
