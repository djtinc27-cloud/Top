import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

const siteOrigin = (
  process.env.VITE_SITE_URL || 'https://djtinc27-cloud.github.io/Top'
).replace(/\/+$/, '');

const today = new Date().toISOString().split('T')[0];

const routes = [
  {
    routePath: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Topex Texnikum — Офлайн-техникум в Ташкенте',
    description:
      'Частный офлайн-техникум в Ташкенте с 2022 года: 8 направлений по гослицензии, 2 года обучения, диплом государственного образца, 4 филиала и Германский техникум.',
  },
  {
    routePath: '/programs',
    priority: '0.9',
    changefreq: 'weekly',
    title: '8 направлений обучения — Topex Texnikum Ташкент',
    description:
      'Все 8 лицензированных направлений Topex Texnikum в Ташкенте: IT, компьютерная графика, аналитика данных, маркетинг, банковское дело, отели и лаборатории.',
  },
  {
    routePath: '/programs/programming',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Программирование | Topex Texnikum — 2 года очно, гос. диплом',
    description:
      'Очная подготовка разработчиков в Ташкенте (Frontend, Backend, БД, проектная практика). 2 года обучения и диплом государственного образца.',
  },
  {
    routePath: '/programs/computer-graphics-design',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Компьютерная графика и дизайн | Topex Texnikum — 2 года очно',
    description:
      'UI/UX, брендинг, векторная и растровая графика, motion-дизайн. 2 года очно, реальные кейсы в портфолио и госдиплом.',
  },
  {
    routePath: '/programs/digital-data-analyst',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Аналитик цифровых данных | Topex Texnikum — 2 года очно',
    description:
      'SQL, Python, BI-дашборды и статистика. Подготовка аналитиков данных в Ташкенте с дипломом государственного образца.',
  },
  {
    routePath: '/programs/marketing-agribusiness',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Маркетинг и агробизнес | Topex Texnikum — 2 года очно',
    description:
      'Цифровой маркетинг, коммерция и экономика агробизнеса. Очное обучение в Ташкенте и стажировки у партнёров.',
  },
  {
    routePath: '/programs/banking',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Банковское дело | Topex Texnikum — 2 года очно',
    description:
      'Финансовый учёт, банковские операции, кредитование и комплаенс. 2 года обучения в Ташкенте с госдипломом.',
  },
  {
    routePath: '/programs/hotel-management',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Управление отелем | Topex Texnikum — 2 года очно',
    description:
      'Гостиничный сервис и туризм с практикой в Hilton Hotel & Residences и Bentley Hotel Tashkent.',
  },
  {
    routePath: '/programs/lab-analyst',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Лаборант-аналитик | Topex Texnikum — 2 года очно',
    description:
      'Химический и микробиологический контроль качества в оснащённых лабораториях Topex Texnikum.',
  },
  {
    routePath: '/programs/medicinal-plants-lab',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Лаборант лекарственных растений | Topex Texnikum — 2 года очно',
    description:
      'Фармакогнозия, ботанический анализ и переработка лекарственного сырья. 2 года очно с практикой.',
  },
  {
    routePath: '/german-texnikum',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Германский техникум Topex (Юнусабад) — приоритетная программа',
    description:
      'Приоритетный трек на Юнусабаде (Богишамол, 276) по стандартам THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule и telc.',
  },
  {
    routePath: '/teachers',
    priority: '0.8',
    changefreq: 'weekly',
    title: 'Преподаватели и дипломы квалификации — Topex Texnikum',
    description:
      'Более 50 преподавателей-практиков с подтверждёнными дипломами и сертификатами.',
  },
  {
    routePath: '/licenses',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Лицензии и сертификаты — Topex Texnikum',
    description:
      'Государственные лицензии филиалов, сертификаты учеников и подтверждённые сертификаты преподавателей Topex Texnikum.',
  },
  {
    routePath: '/campuses',
    priority: '0.8',
    changefreq: 'monthly',
    title: '4 филиала в Ташкенте — Topex Texnikum',
    description:
      'Адреса, расписание и ориентиры 4 локаций Topex Texnikum в Ташкенте: Чиланзар, Сергели, Юнусабад и Германский техникум.',
  },
  {
    routePath: '/news',
    priority: '0.8',
    changefreq: 'daily',
    title: 'Новости и события — Topex Texnikum',
    description:
      'Публикации приёмной комиссии, итоги предметных олимпиад и события кампусов Topex Texnikum.',
  },
  {
    routePath: '/apply',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Подача заявки на поступление — Topex Texnikum',
    description:
      'Подайте заявку на 2026/2027 учебный год: обучение 2 500 000 сум/мес, общежитие 1 000 000 сум/мес.',
  },
];

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function generateSitemapXml() {
  const urlEntries = routes
    .map((r) => {
      const loc = `${siteOrigin}${r.routePath === '/' ? '/' : r.routePath}`;
      const alternates = ['ru', 'uz', 'de']
        .map(
          (lang) =>
            `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(
              `${loc}?lang=${lang}`
            )}" />`
        )
        .join('\n');

      return `  <url>
    <loc>${escapeXml(loc)}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(loc)}" />
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>
`;
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin.html

Sitemap: ${siteOrigin}/sitemap.xml
`;
}

function adjustRelativeAssetPaths(html, depth) {
  if (depth <= 0) return html;
  const relPrefix = '../'.repeat(depth);
  return html
    .replace(/(href|src)="\.\/assets\//g, `$1="${relPrefix}assets/`)
    .replace(/(href|src)='\.\/assets\//g, `$1='${relPrefix}assets/`);
}

function injectHeadTags(baseHtml, route, depth) {
  const canonicalUrl = `${siteOrigin}${route.routePath === '/' ? '/' : route.routePath}`;
  let out = adjustRelativeAssetPaths(baseHtml, depth);

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(route.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(route.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`
  );

  const extraSeoTags = [
    `    <meta name="robots" content="index, follow" />`,
    `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `    <link rel="alternate" hreflang="ru" href="${escapeHtmlAttr(`${canonicalUrl}?lang=ru`)}" />`,
    `    <link rel="alternate" hreflang="uz" href="${escapeHtmlAttr(`${canonicalUrl}?lang=uz`)}" />`,
    `    <link rel="alternate" hreflang="de" href="${escapeHtmlAttr(`${canonicalUrl}?lang=de`)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  ].join('\n');

  out = out.replace('</head>', `${extraSeoTags}\n  </head>`);
  return out;
}

fs.mkdirSync(publicDir, { recursive: true });
const sitemapContent = generateSitemapXml();
const robotsContent = generateRobotsTxt();
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent, 'utf8');

if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent, 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsContent, 'utf8');

  const baseIndexPath = path.join(distDir, 'index.html');
  if (fs.existsSync(baseIndexPath)) {
    const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');

    for (const route of routes) {
      if (route.routePath === '/') {
        const homeHtml = injectHeadTags(baseHtml, route, 0);
        fs.writeFileSync(baseIndexPath, homeHtml, 'utf8');
        continue;
      }

      const relSegments = route.routePath.replace(/^\/+/, '').split('/').filter(Boolean);
      const targetDir = path.join(distDir, ...relSegments);
      fs.mkdirSync(targetDir, { recursive: true });
      const routeHtml = injectHeadTags(baseHtml, route, relSegments.length);
      fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
    }
  }

  const distAdminHtml = path.join(distDir, 'admin.html');
  if (fs.existsSync(distAdminHtml)) {
    const adminHtml = fs.readFileSync(distAdminHtml, 'utf8');
    const adminDir = path.join(distDir, 'admin');
    fs.mkdirSync(adminDir, { recursive: true });
    fs.writeFileSync(
      path.join(adminDir, 'index.html'),
      adjustRelativeAssetPaths(adminHtml, 1),
      'utf8'
    );
  }

  console.log(
    `SEO pre-render complete: ${routes.length} routes + /admin, sitemap.xml & robots.txt written.`
  );
} else {
  console.log('Generated public/sitemap.xml and public/robots.txt (dist/ not present yet).');
}
