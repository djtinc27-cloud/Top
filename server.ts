import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';

const PORT = Number(process.env.PORT) || 3000;
const FIVE_MINUTES_MS = 5 * 60 * 1000;

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  content: string;
}

const applyRateMap = new Map<string, number>();
const chatWindowMap = new Map<string, { count: number; resetAt: number }>();
let cachedTelegramChatId: string | null = process.env.TELEGRAM_CHAT_ID?.trim() || null;
const WORKER_PROXY_URL = (
  process.env.WORKER_PROXY_URL?.trim() || 'https://topex.djtinc27.workers.dev'
).replace(/\/+$/, '');

const SYSTEM_PROMPT = `Ты — официальный приёмный консультант частного офлайн-техникума Topex Texnikum (Ташкент, Узбекистан). Отвечай кратко, по фактам и на языке вопроса (русский, узбекский или английский).
Ключевые факты о Topex Texnikum:
- Работает в Ташкенте с 2022 года, более 700 учеников (включая 10–11 классы и выпускников 9 классов), более 50 преподавателей-практиков.
- Государственная лицензия подтверждена на все 8 направлений (4 скана размещены на сайте). Выпускники получают диплом государственного образца.
- Срок обучения: 2 года (очно). Подходит как с нуля, так и для повышения квалификации; есть подготовка к олимпиадам.
- 8 направлений: Программирование, Маркетинг и агробизнес, Компьютерная графика и дизайн, Банковское дело, Управление отелем, Аналитик цифровых данных, Лаборант-аналитик, Лаборант лекарственных растений.
- Языки обучения и экзамена: узбекский и русский (также консультации доступны на русском, узбекском и английском).
- Цены (в узбекских сумах): обучение — 2 500 000 сум/мес или 20 000 000 сум/год. Общежитие — 1 000 000 сум/мес или 10 000 000 сум/год. Есть гранты при зачислении.
- Экзамены: вступительный экзамен — письменный (математика и родной язык на узбекском или русском языке), результаты за 3 рабочих дня. Переводные экзамены с курса на курс — письменные.
- Активный набор: май–сентябрь, подавать заявку можно круглогодично.
- Филиалы (4):
  1) Чиланзар (главный филиал): Xalqlar Do‘stligi MFY, Cho‘ponota ko‘chasi, 39-uy (41°17'00.7"N 69°12'37.9"E)
  2) Сергели: Сиргали-3, улица Янги Сиргали йули, 49 (41°12'41.3"N 69°13'51.6"E)
  3) Юнусабад: Богишамол, 276 (41°21'03.3"N 69°19'40.6"E)
  4) Германский техникум (приоритетный трек): расположен в Юнусобаде (ул. Богишамол, 276), партнёры: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs, telc.
- Контакты приёмной комиссии: +998 55 588 44 77, +998 78 777 44 77, topexinfo@topexqabul.uz, режим работы Du–Sha 08:00–18:00.
Если точных индивидуальных условий нет в базе знаний, честно сообщи об этом и предложи оставить заявку или позвонить в приёмную комиссию.`;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

async function fetchWithTimeout(url: string, init: RequestInit, ms: number): Promise<globalThis.Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function resolveTelegramChatId(botToken: string): Promise<string | null> {
  if (cachedTelegramChatId) return cachedTelegramChatId;
  try {
    const res = await fetchWithTimeout(
      `https://api.telegram.org/bot${botToken}/getUpdates?limit=20`,
      { method: 'GET' },
      8000
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      ok?: boolean;
      result?: Array<{ message?: { chat?: { id?: number | string } } }>;
    };
    if (json.ok && Array.isArray(json.result)) {
      for (let i = json.result.length - 1; i >= 0; i -= 1) {
        const chatId = json.result[i]?.message?.chat?.id;
        if (chatId !== undefined && chatId !== null) {
          cachedTelegramChatId = String(chatId);
          return cachedTelegramChatId;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

async function sendToTelegram(text: string): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!botToken) return false;

  const chatId = await resolveTelegramChatId(botToken);
  if (!chatId) return false;

  try {
    const res = await fetchWithTimeout(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      },
      10000
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  const ALLOWED_ORIGINS = new Set([
    'https://djtinc27-cloud.github.io',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ]);
  app.use('/api', (req: Request, res: Response, next) => {
    const origin = req.headers.origin;
    if (origin && ALLOWED_ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Vary', 'Origin');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  // Healthcheck
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Server-side Pollinations.ai proxy (protects POLLINATIONS_API_KEY)
  app.post('/api/chat', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const rate = chatWindowMap.get(ip);
    if (rate && rate.resetAt > now) {
      if (rate.count >= 30) {
        res.status(429).json({ error: 'TOO_MANY_REQUESTS' });
        return;
      }
      rate.count += 1;
    } else {
      chatWindowMap.set(ip, { count: 1, resetAt: now + FIVE_MINUTES_MS });
    }

    const body = req.body as {
      prompt?: unknown;
      history?: unknown;
      language?: unknown;
    };

    const prompt = sanitizeText(body?.prompt, 500);
    if (!prompt) {
      res.status(400).json({ error: 'EMPTY_PROMPT' });
      return;
    }

    const lang = body?.language === 'uz' || body?.language === 'de' ? body.language : 'ru';
    const rawHistory = Array.isArray(body?.history) ? body.history.slice(-6) : [];
    const safeHistory: ChatHistoryEntry[] = rawHistory
      .filter(
        (item): item is { role: 'user' | 'assistant'; content: string } =>
          typeof item === 'object' &&
          item !== null &&
          ((item as { role?: unknown }).role === 'user' ||
            (item as { role?: unknown }).role === 'assistant') &&
          typeof (item as { content?: unknown }).content === 'string'
      )
      .map((item) => ({
        role: item.role,
        content: sanitizeText(item.content, 1000),
      }))
      .filter((item) => item.content.length > 0);

    while (safeHistory.length > 0 && safeHistory[0].role !== 'user') {
      safeHistory.shift();
    }

    const messages = [
      {
        role: 'system' as const,
        content: `${SYSTEM_PROMPT}\nЯзык ответа: ${lang === 'uz' ? 'узбекский (латиница)' : lang === 'de' ? 'немецкий' : 'русский'}.`,
      },
      ...safeHistory,
      { role: 'user' as const, content: prompt },
    ];

    const apiKey = process.env.POLLINATIONS_API_KEY?.trim();
    const model = process.env.POLLINATIONS_MODEL?.trim() || 'openai';

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const endpoints = apiKey
      ? ['https://gen.pollinations.ai/v1/chat/completions', 'https://text.pollinations.ai/openai']
      : ['https://text.pollinations.ai/openai'];

    for (const url of endpoints) {
      try {
        const apiRes = await fetchWithTimeout(
          url,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ model, messages, temperature: 0.4 }),
          },
          18000
        );

        if (!apiRes.ok) continue;

        const ct = apiRes.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const json = (await apiRes.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const reply = json?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            res.json({ reply });
            return;
          }
        } else {
          const textReply = (await apiRes.text()).trim();
          if (textReply) {
            res.json({ reply: textReply });
            return;
          }
        }
      } catch {
        // Try next endpoint
      }
    }

    // Server-side fallback to configured Cloudflare Worker proxy (when POLLINATIONS_API_KEY isn't set locally)
    try {
      const workerRes = await fetchWithTimeout(
        `${WORKER_PROXY_URL}/api/chat`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, history: safeHistory, language: lang }),
        },
        18000
      );
      if (workerRes.ok) {
        const workerJson = (await workerRes.json()) as { reply?: string };
        if (typeof workerJson?.reply === 'string' && workerJson.reply.trim()) {
          res.json({ reply: workerJson.reply.trim() });
          return;
        }
      }
    } catch {
      // Fall through to 502
    }

    res.status(502).json({ error: 'POLLINATIONS_UNAVAILABLE' });
  });

  // Server-side admission application proxy with strict 5-minute cooldown & Telegram forwarding
  app.post('/api/apply', async (req: Request, res: Response) => {
    const body = req.body as {
      applicationId?: unknown;
      fullName?: unknown;
      phone?: unknown;
      directionTitle?: unknown;
      studyLanguage?: unknown;
      branchName?: unknown;
      consent?: unknown;
      website_url?: unknown;
    };

    // Honeypot
    if (typeof body?.website_url === 'string' && body.website_url.trim() !== '') {
      res.json({ ok: true });
      return;
    }

    const fullName = sanitizeText(body?.fullName, 100);
    const phone = sanitizeText(body?.phone, 20);
    const directionTitle = sanitizeText(body?.directionTitle, 100);
    const studyLanguage = sanitizeText(body?.studyLanguage, 10).toUpperCase();
    const branchName = sanitizeText(body?.branchName, 120);
    const applicationId = sanitizeText(body?.applicationId, 80);

    if (fullName.length < 2 || !/^\+998[0-9]{9}$/.test(phone) || body?.consent !== true) {
      res.status(400).json({ error: 'INVALID_PAYLOAD' });
      return;
    }

    const ip = getClientIp(req);
    const ipKey = `ip:${ip}`;
    const phoneKey = `phone:${phone}`;
    const now = Date.now();

    const blockedUntil = Math.max(
      applyRateMap.get(ipKey) ?? 0,
      applyRateMap.get(phoneKey) ?? 0
    );

    if (blockedUntil > now) {
      res.status(429).json({
        error: 'RATE_LIMITED',
        waitSeconds: Math.ceil((blockedUntil - now) / 1000),
      });
      return;
    }

    applyRateMap.set(ipKey, now + FIVE_MINUTES_MS);
    applyRateMap.set(phoneKey, now + FIVE_MINUTES_MS);

    const tgMessage = [
      'Новая заявка — Topex Texnikum',
      `ID: ${applicationId || 'N/A'}`,
      `Имя: ${fullName}`,
      `Телефон: ${phone}`,
      `Направление: ${directionTitle}`,
      `Филиал: ${branchName}`,
      `Язык: ${studyLanguage}`,
    ].join('\n');

    let deliveredToTelegram = await sendToTelegram(tgMessage);
    if (!deliveredToTelegram) {
      try {
        const workerRes = await fetchWithTimeout(
          `${WORKER_PROXY_URL}/api/apply`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              applicationId,
              fullName,
              phone,
              directionTitle,
              studyLanguage,
              branchName,
              consent: true,
              website_url: '',
            }),
          },
          10000
        );
        if (workerRes.ok) {
          const wJson = (await workerRes.json()) as { deliveredToTelegram?: boolean };
          deliveredToTelegram = Boolean(wJson.deliveredToTelegram);
        }
      } catch {
        // Ignore fallback error
      }
    }
    res.json({ ok: true, deliveredToTelegram });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);

    app.get('/admin.html', async (req: Request, res: Response) => {
      const html = fs.readFileSync(path.resolve('admin.html'), 'utf-8');
      const transformed = await vite.transformIndexHtml(req.originalUrl, html);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(transformed);
    });

    app.get('*', async (req: Request, res: Response) => {
      const html = fs.readFileSync(path.resolve('index.html'), 'utf-8');
      const transformed = await vite.transformIndexHtml(req.originalUrl, html);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(transformed);
    });
  } else {
    const distDir = path.resolve('dist');
    app.use(express.static(distDir));
    app.get('/admin.html', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'admin.html'));
    });
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Topex Texnikum server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
