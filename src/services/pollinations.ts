import { BLUEPRINT_LIMITS, sanitizePlainText } from '@/src/security/validation';
import type { ChatMessage, Language } from '@/src/types';

const STATIC_SYSTEM_PROMPT = `Ты — официальный приёмный консультант частного офлайн-техникума Topex Texnikum (Ташкент, Узбекистан). Отвечай кратко, по фактам и на языке вопроса (RU/UZ/EN).
Факты: 8 направлений (Программирование, Маркетинг и агробизнес, Компьютерная графика и дизайн, Банковское дело, Управление отелем, Аналитик цифровых данных, Лаборант-аналитик, Лаборант лекарственных растений). 2 года очно, диплом гос. образца. Обучение: 2 500 000 сум/мес (20 000 000/год). Общежитие: 1 000 000 сум/мес (10 000 000/год). Экзамены письменные (математика + родной язык, результаты за 3 рабочих дня). 4 филиала: Чиланзар (главный, Cho‘ponota 39), Сергели (Янги Сиргали йули, 49), Юнусабад (Богишамол, 276) и Германский техникум в Юнусабаде (Богишамол, 276). Телефоны: +998 55 588 44 77, +998 78 777 44 77.`;

async function callPublicPollinationsFallback(
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
  userInput: string,
  language: Language
): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch('https://text.pollinations.ai/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'openai',
        messages: [
          {
            role: 'system',
            content: `${STATIC_SYSTEM_PROMPT}\nЯзык ответа: ${language === 'uz' ? 'узбекский' : language === 'en' ? 'английский' : 'русский'}.`,
          },
          ...history,
          { role: 'user', content: userInput },
        ],
        temperature: 0.4,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const text = json?.choices?.[0]?.message?.content?.trim();
      if (text) return text;
    } else {
      const raw = (await res.text()).trim();
      if (raw) return raw;
    }
    throw new Error('Empty fallback response');
  } finally {
    window.clearTimeout(timer);
  }
}

export async function askPollinationsAdvisor(
  history: ChatMessage[],
  userInput: string,
  language: Language
): Promise<string> {
  const sanitizedInput = sanitizePlainText(userInput, BLUEPRINT_LIMITS.chatMessageMax);
  if (!sanitizedInput) {
    throw new Error('Empty prompt');
  }

  const recentHistory = history
    .filter((m) => !m.isError)
    .slice(-6)
    .map((m) => ({
      role: m.role,
      content: sanitizePlainText(m.content, 1000),
    }));

  // Prefer server-side proxy (/api/chat) when Express backend is running;
  // automatically fall back to public Pollinations endpoint on static hosts (GitHub Pages).
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: sanitizedInput,
        history: recentHistory,
        language,
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as { reply?: string };
      if (typeof data.reply === 'string' && data.reply.trim()) {
        return data.reply.trim();
      }
    }
  } catch {
    // Fall through to static fallback
  }

  return await callPublicPollinationsFallback(recentHistory, sanitizedInput, language);
}
