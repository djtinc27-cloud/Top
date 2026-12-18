# Topex Texnikum — Официальный веб-сайт и портал приёмной комиссии

Многостраничное адаптивное веб-приложение для частного офлайн-техникума **Topex Texnikum** (Ташкент, Узбекистан, основан в 2022 году).

## Ключевые возможности

- **Трёхъязычная локализация (`RU | UZ | DE`)** с сохранением выбора в URL (`?lang=ru|uz|de`), `localStorage`, динамическими `hreflang`-тегами и современной узбекской латиницей (`O‘`, `G‘`, `Sh`, `Ch`).
- **Многостраничная маршрутизация и статическая предгенерация для SEO:**
  - `/` — главная страница (оффер, партнёры, направления, преимущества, преподаватели, филиалы, новости, заявки)
  - `/programs` и `/programs/[slug]` — 8 отдельных SEO-страниц по каждому направлению подготовки
  - `/german-texnikum` — приоритетная программа «Германский техникум» (Юнусабад, Богишамол 276)
  - `/teachers` — преподаватели-практики и просмотр подтверждённых дипломов
  - `/campuses` — 4 филиала в Ташкенте, карты и 4 государственные лицензии
  - `/news` и `/news/[id]` — лента новостей и отдельные страницы публикаций
  - `/apply` — онлайн-заявка с валидацией телефона `+998XXXXXXXXX` и защитой от спама
  - `/admin` и `/admin.html` — защищённая админ-панель (Firebase Authentication + RBAC)
- **Панель администратора и RBAC (Firebase):**
  - Главный супер-админ (`djtinc27@gmail.com`) с подтверждённым email управляет ролями сотрудников в коллекции `/admin_roles`.
  - Гранулярные права: доступ к новостям, преподавателям и дипломам, заявкам абитуриентов и назначению администраторов.
  - Безопасные правила `firestore.rules` (двухколлекционная модель публикаций и черновиков, защита персональных данных абитуриентов).
- **ИИ-консультант и уведомления в Telegram:**
  - Запросы к Pollinations AI и боту приёмной комиссии `@TopExTexnikum_bot` проксируются строго на стороне сервера (`server.ts` в Node-режиме или Cloudflare Worker `https://topex.djtinc27.workers.dev` на статическом хостинге GitHub Pages). Секретные ключи никогда не попадают в клиентскую сборку.

## Структура проекта

```text
├── index.html                  # Точка входа основного приложения
├── admin.html                  # Точка входа портала сотрудников (/admin.html)
├── server.ts                   # Express-сервер с API-прокси (/api/chat, /api/apply)
├── scripts/generate-seo.mjs    # Генератор sitemap.xml, robots.txt и статических HTML-маршрутов
├── firestore.rules             # Правила безопасности Cloud Firestore
├── firebase-blueprint.json     # Схема коллекций Firestore и Auth
├── public/                     # Статические ассеты (.nojekyll, партнёры, sitemap.xml, robots.txt)
└── src/
    ├── App.tsx                 # Маршрутизатор и композиция страниц
    ├── data/topexData.ts       # Контент (RU/UZ/DE), 8 направлений, филиалы, лицензии
    ├── security/validation.ts  # Санитизация ввода, валидация телефонов/URL и кулдауны
    ├── services/
    │   ├── firebase.ts         # Firestore CRUD и RBAC-разрешения
    │   └── pollinations.ts     # Клиент ИИ-консультанта и резервные ответы
    ├── utils/
    │   ├── router.ts           # History API маршрутизация (root и /Top/)
    │   └── seo.ts              # Метатеги, canonical, hreflang и Schema.org JSON-LD
    └── components/             # UI-компоненты, разделы и AdminPanel
```

## Переменные окружения (`.env`)

Создайте локальный `.env` на основе `.env.example` (не добавляйте `.env` в Git):

```env
POLLINATIONS_API_KEY=...
POLLINATIONS_MODEL=openai
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
VITE_API_BASE_URL=
```

## Команды разработки и сборки

```bash
# 1. Установка зависимостей
npm install

# 2. Локальная разработка (Vite + Express на порту 3000)
npm run dev

# 3. Проверка TypeScript
npm run lint

# 4. Продакшн-сборка (включая sitemap.xml, robots.txt и предгенерацию маршрутов)
npm run build

# 5. Сборка для GitHub Pages с базовым путём /Top/
npm run build:gh
```
