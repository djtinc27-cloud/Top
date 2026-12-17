/**
 * Free Cloudflare Worker proxy for Topex Texnikum (100,000 req/day free tier).
 * Keeps POLLINATIONS_API_KEY, TELEGRAM_BOT_TOKEN, and TELEGRAM_CHAT_ID encrypted
 * on Cloudflare's edge — never exposed in GitHub or browser JavaScript.
 *
 * Setup (2 minutes, free):
 * 1. Create a Worker at https://dash.cloudflare.com -> Workers & Pages -> Create
 * 2. Paste this file into the Worker code editor and Deploy.
 * 3. In Worker Settings -> Variables and Secrets, add (as Secrets):
 *    - POLLINATIONS_API_KEY
 *    - TELEGRAM_BOT_TOKEN
 *    - TELEGRAM_CHAT_ID
 * 4. In GitHub repo Settings -> Secrets and variables -> Actions -> Variables:
 *    add VITE_API_BASE_URL = https://<your-worker-subdomain>.workers.dev
 */

const ALLOWED_ORIGINS = new Set([
  'https://djtinc27-cloud.github.io',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

const SYSTEM_PROMPT = `Ты — официальный приёмный консультант частного офлайн-техникума Topex Texnikum (Ташкент, Узбекистан). Отвечай кратко, по фактам и на языке вопроса (RU/UZ/EN).
Факты: работает с 2022 года, 700+ учеников, 50+ преподавателей-практиков, гослицензия на все 8 направлений, диплом гос. образца, срок 2 года очно.
8 направлений: Программирование, Маркетинг и агробизнес, Компьютерная графика и дизайн, Банковское дело, Управление отелем, Аналитик цифровых данных, Лаборант-аналитик, Лаборант лекарственных растений.
Цены: обучение 2 500 000 сум/мес (20 000 000/год), общежитие 1 000 000 сум/мес (10 000 000/год), есть гранты.
Экзамены: письменный вступительный (математика и родной язык на узб/рус, результаты за 3 рабочих дня), переводные экзамены письменные.
Филиалы (4): Чиланзар (главный, Cho'ponota 39), Сергели (Янги Сиргали йули, 49), Юнусабад (Богишамол, 276) и Германский техникум в Юнусабаде (Богишамол, 276).
Телефоны: +998 55 588 44 77, +998 78 777 44 77.`;

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://djtinc27-cloud.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function sanitizeText(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST') {
      return Response.json({ error: 'METHOD_NOT_ALLOWED' }, { status: 405, headers });
    }

    if (url.pathname === '/api/chat') {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: 'INVALID_JSON' }, { status: 400, headers });
      }

      const prompt = sanitizeText(body?.prompt, 500);
      if (!prompt) {
        return Response.json({ error: 'EMPTY_PROMPT' }, { status: 400, headers });
      }

      const lang = body?.language === 'uz' || body?.language === 'en' ? body.language : 'ru';
      const rawHistory = Array.isArray(body?.history) ? body.history.slice(-6) : [];
      const history = rawHistory
        .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map((m) => ({ role: m.role, content: sanitizeText(m.content, 1000) }))
        .filter((m) => m.content.length > 0);
      while (history.length > 0 && history[0].role !== 'user') history.shift();

      const messages = [
        {
          role: 'system',
          content: `${SYSTEM_PROMPT}\nЯзык ответа: ${lang === 'uz' ? 'узбекский' : lang === 'en' ? 'английский' : 'русский'}.`,
        },
        ...history,
        { role: 'user', content: prompt },
      ];

      const apiKey = (env.POLLINATIONS_API_KEY || '').trim();
      const apiHeaders = { 'Content-Type': 'application/json' };
      if (apiKey) apiHeaders.Authorization = `Bearer ${apiKey}`;

      const endpoint = apiKey
        ? 'https://gen.pollinations.ai/v1/chat/completions'
        : 'https://text.pollinations.ai/openai';

      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: apiHeaders,
        body: JSON.stringify({ model: 'openai', messages, temperature: 0.4 }),
      });

      if (!upstream.ok) {
        return Response.json({ error: 'UPSTREAM_ERROR' }, { status: 502, headers });
      }

      const json = await upstream.json();
      const reply = json?.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return Response.json({ error: 'EMPTY_REPLY' }, { status: 502, headers });
      }
      return Response.json({ reply }, { headers });
    }

    if (url.pathname === '/api/apply') {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: 'INVALID_JSON' }, { status: 400, headers });
      }

      if (typeof body?.website_url === 'string' && body.website_url.trim() !== '') {
        return Response.json({ ok: true }, { headers });
      }

      const fullName = sanitizeText(body?.fullName, 100);
      const phone = sanitizeText(body?.phone, 20);
      const directionTitle = sanitizeText(body?.directionTitle, 100);
      const branchName = sanitizeText(body?.branchName, 120);
      const studyLanguage = sanitizeText(body?.studyLanguage, 10).toUpperCase();

      if (fullName.length < 2 || !/^\+998[0-9]{9}$/.test(phone) || body?.consent !== true) {
        return Response.json({ error: 'INVALID_PAYLOAD' }, { status: 400, headers });
      }

      const botToken = (env.TELEGRAM_BOT_TOKEN || '').trim();
      const chatId = (env.TELEGRAM_CHAT_ID || '').trim();
      if (!botToken || !chatId) {
        return Response.json({ ok: true, deliveredToTelegram: false }, { headers });
      }

      const text = [
        'Новая заявка — Topex Texnikum',
        `Имя: ${fullName}`,
        `Телефон: ${phone}`,
        `Направление: ${directionTitle}`,
        `Филиал: ${branchName}`,
        `Язык: ${studyLanguage}`,
      ].join('\n');

      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      });

      return Response.json({ ok: true, deliveredToTelegram: tgRes.ok }, { headers });
    }

    return Response.json({ error: 'NOT_FOUND' }, { status: 404, headers });
  },
};
