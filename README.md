# Topex Texnikum — Веб-сайт, серверный прокси и админ-портал

Официальный веб-сайт частного офлайн-техникума **Topex Texnikum** (Ташкент, Узбекистан): 8 лицензированных направлений, 2 года обучения, диплом государственного образца, 4 филиала (включая Германский техникум в Юнусабаде, ул. Богишамол, 276).

## Архитектура проекта

- `index.html` + `src/App.tsx` — публичный мультиязычный сайт (**RU / UZ / EN**) без каких-либо ссылок или упоминаний админ-панели.
- `admin.html` + `src/admin-main.tsx` — отдельный защищённый вход для администраторов (`admin@topex.uz` и `doriush@topex.uz`).
- `server.ts` — Express-сервер с поддержкой Vite (dev) и `dist/` (prod), содержащий:
  - `POST /api/chat` — серверный прокси для **Pollinations.ai** (ключ `POLLINATIONS_API_KEY` хранится только на сервере).
  - `POST /api/apply` — серверный прокси отправки заявок в Telegram-бот `@TopExTexnikum_bot` (`TELEGRAM_BOT_TOKEN`) с жёстким ограничением частоты **1 заявка раз в 5 минут** на IP/номер телефона.
- `src/services/firebase.ts` — работа с Firebase Auth и Cloud Firestore (лимит новостей `15` по умолчанию, максимум `50` по кнопке «Посмотреть все»).
- `firestore.rules` и `firebase-blueprint.json` — серверные правила безопасности Firestore.

## Настройка секретов окружения (обязательно для AI-чата и Telegram-бота)

Секретные токены **никогда не хранятся в клиентском коде**. Задайте их в панели **Settings → Secrets** (или в `.env` на сервере по шаблону `.env.example`):

- `POLLINATIONS_API_KEY` — ваш API-ключ Pollinations (`sk_...`)
- `POLLINATIONS_MODEL` — модель Pollinations (по умолчанию `openai`)
- `TELEGRAM_BOT_TOKEN` — токен Telegram-бота `@TopExTexnikum_bot`
- `TELEGRAM_CHAT_ID` — ID чата/группы получателя заявок (если не задан, сервер автоматически подставит чат из последнего сообщения боту `getUpdates`; для этого отправьте `/start` боту `@TopExTexnikum_bot`).

## Настройка админ-портала (`admin.html`)

1. Откройте `/admin.html` (например, `https://ваш-домен/admin.html`).
2. Войдите под одним из созданных в Firebase Authentication аккаунтов: `admin@topex.uz` или `doriush@topex.uz`.
3. Правила `firestore.rules` проверяют `request.auth.token.email_verified == true`. Если аккаунт был создан в консоли вручную и не верифицирован, в `admin.html` нажмите кнопку «Отправить письмо подтверждения» (либо отметьте email подтверждённым в Firebase).

## Логотипы партнёров

Все 19 логотипов подключаются по внешним URL из репозитория `https://djtinc27-cloud.github.io/topex/` с безопасной резервной заглушкой.

## Локальный запуск и сборка

```bash
npm install
npm run dev       # http://localhost:3000 и http://localhost:3000/admin.html
npm run lint      # проверка TypeScript
npm run build     # сборка dist/index.html и dist/admin.html
npm start         # запуск продакшен-сервера
```
