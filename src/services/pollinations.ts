import { BRANCHES, BRAND_INFO, DIRECTIONS, PRICING_DATA } from '@/src/data/topexData';
import {
  BLUEPRINT_LIMITS,
  checkCooldown,
  markCooldown,
  resolveApiEndpoint,
  sanitizePlainText,
} from '@/src/security/validation';
import type { ChatMessage, Language } from '@/src/types';

const STATIC_SYSTEM_PROMPT = `Ты — официальный приёмный консультант частного офлайн-техникума Topex Texnikum (Ташкент, Узбекистан). Отвечай кратко, по фактам и на языке вопроса (RU/UZ/DE).
Факты: 8 направлений (Программирование, Маркетинг и агробизнес, Компьютерная графика и дизайн, Банковское дело, Управление отелем, Аналитик цифровых данных, Лаборант-аналитик, Лаборант лекарственных растений). 2 года очно, диплом гос. образца. Обучение: 2 500 000 сум/мес (20 000 000/год). Общежитие: 1 000 000 сум/мес (10 000 000/год). Экзамены письменные (математика + родной язык, результаты за 3 рабочих дня). 4 филиала: Чиланзар (главный, Cho‘ponota 39), Сергели (Янги Сиргали йули, 49), Юнусабад (Богишамол, 276) и Германский техникум в Юнусабаде (Богишамол, 276). Телефоны: +998 55 588 44 77, +998 78 777 44 77.`;

const ANON_POLLINATIONS_COOLDOWN_MS = 46 * 1000;

function sanitizeHistoryForOpenAI(
  history: ChatMessage[]
): Array<{ role: 'user' | 'assistant'; content: string }> {
  const filtered = history
    .filter((m) => !m.isError && !m.id.startsWith('welcome'))
    .slice(-6)
    .map((m) => ({
      role: m.role,
      content: sanitizePlainText(m.content, 1000),
    }))
    .filter((m) => m.content.length > 0);

  while (filtered.length > 0 && filtered[0].role !== 'user') {
    filtered.shift();
  }
  return filtered;
}

function buildVerifiedFallbackReply(userInput: string, language: Language): string {
  const q = userInput.toLowerCase();

  const asksPrice =
    /стоим|цен|оплат|контракт|сумм|общежит|грант|нарх|to‘lov|tolov|yotoqxona|pul|gebühr|preis|kosten|wohnheim|stipend/.test(
      q
    );
  const asksExams =
    /экзамен|тест|поступ|прием|приём|предмет|документ|имтиҳон|imtihon|qabul|hujjat|prüfung|aufnahme|bewerb|fach/.test(
      q
    );
  const asksGerman =
    /герман|немец|deggendorf|telc|dual|germaniya|nemis|deutsch/.test(q);
  const asksBranches =
    /адрес|филиал|где|локац|карт|чиланзар|сергели|юнусабад|manzil|filial|qayer|standort|adresse|wo|taschkent/.test(
      q
    );
  const asksDirections =
    /направлен|факультет|професс|специальност|программ|дизайн|банк|лабор|маркетинг|отел|yo‘nalish|yonalish|fakultet|programm|richtung|studium/.test(
      q
    );
  const asksDiploma =
    /лиценз|диплом|госуд|официаль|признан|litsenziya|diplom|davlat|lizenz|staatlich|anerkannt/.test(
      q
    );

  if (asksPrice) {
    if (language === 'uz') {
      return `Topex Texnikum o‘qish va yotoqxona narxlari:\n• O‘qish: ${PRICING_DATA.tuitionMonthlyUzs} so‘m/oy (${PRICING_DATA.tuitionYearlyUzs} so‘m/yil).\n• Yotoqxona: ${PRICING_DATA.dormMonthlyUzs} so‘m/oy (${PRICING_DATA.dormYearlyUzs} so‘m/yil).\n• O‘qish muddati: ${PRICING_DATA.studyDurationYears} yil (kunduzgi).\nQabul bo‘limi: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'de') {
      return `Studiengebühren und Wohnheim bei Topex Texnikum:\n• Studium: ${PRICING_DATA.tuitionMonthlyUzs} UZS/Monat (${PRICING_DATA.tuitionYearlyUzs} UZS/Jahr).\n• Wohnheim: ${PRICING_DATA.dormMonthlyUzs} UZS/Monat (${PRICING_DATA.dormYearlyUzs} UZS/Jahr).\n• Dauer: ${PRICING_DATA.studyDurationYears} Jahre Vollzeit inklusive Leistungsstipendien.\nBeratung: ${BRAND_INFO.phones[0]}`;
    }
    return `Стоимость обучения и общежития в Topex Texnikum:\n• Обучение: ${PRICING_DATA.tuitionMonthlyUzs} сум/мес (${PRICING_DATA.tuitionYearlyUzs} сум/год).\n• Общежитие: ${PRICING_DATA.dormMonthlyUzs} сум/мес (${PRICING_DATA.dormYearlyUzs} сум/год).\n• Срок обучения: ${PRICING_DATA.studyDurationYears} года очно, доступны гранты при зачислении.\nПриёмная комиссия: ${BRAND_INFO.phones[0]}`;
  }

  if (asksExams) {
    if (language === 'uz') {
      return `Kirish imtihoni yozma shaklda matematika va ona tili fanlaridan (o‘zbek yoki rus tilida) o‘tkaziladi. Natijalar 3 ish kuni ichida e’lon qilinadi. Kursdan kursga o‘tish imtihonlari ham yozma shaklda. Asosiy qabul may–sentabr oylarida, ariza esa yil davomida qabul qilinadi. Tel: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'de') {
      return `Die Aufnahmeprüfung erfolgt schriftlich in Mathematik und Muttersprache (Usbekisch oder Russisch); Ergebnisse liegen innerhalb von 3 Werktagen vor. Versetzungsprüfungen sind ebenfalls schriftlich. Hauptaufnahme Mai–September, Bewerbung ganzjährig. Tel.: ${BRAND_INFO.phones[0]}`;
    }
    return `Вступительный экзамен проводится письменно по математике и родному языку (на узбекском или русском языке по выбору), результаты объявляются в течение 3 рабочих дней. Переводные экзамены с курса на курс также письменные. Активный набор — с мая по сентябрь, заявки принимаются круглый год. Тел: ${BRAND_INFO.phones[0]}`;
  }

  if (asksGerman) {
    const germanBranch = BRANCHES.find((b) => b.id === 'german');
    if (language === 'uz') {
      return `Germaniya texnikumi Yunusobod tumanida (${germanBranch?.address || 'Bog‘ishamol, 276'}) joylashgan. Hamkorlar: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs va telc. Batafsil ma’lumot: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'de') {
      return `Das Deutsche Technikum befindet sich in Yunusabad (${germanBranch?.address || 'Bogishamol-Str. 276, Taschkent'}). Partner: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs und telc. Kontakt: ${BRAND_INFO.phones[0]}`;
    }
    return `Германский техникум (приоритетный трек) расположен в Юнусабаде по адресу: ${germanBranch?.address || 'ул. Богишамол, 276'}. Международные партнёры: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs и telc. Телефон: ${BRAND_INFO.phones[0]}`;
  }

  if (asksBranches) {
    const list = BRANCHES.map((b) => `• ${b.name[language]}: ${b.address}`).join('\n');
    return `${
      language === 'uz'
        ? 'Topex Texnikum filiallari (Toshkent):'
        : language === 'de'
        ? 'Standorte von Topex Texnikum in Taschkent:'
        : 'Филиалы Topex Texnikum в Ташкенте:'
    }\n${list}\n${BRAND_INFO.schedule} · ${BRAND_INFO.phones.join(' · ')}`;
  }

  if (asksDirections) {
    const dirs = DIRECTIONS.map((d) => `${d.code}. ${d.title[language]}`).join('\n');
    return `${
      language === 'uz'
        ? '8 ta litsenziyalangan yo‘nalish (2 yil kunduzgi):'
        : language === 'de'
        ? '8 staatlich lizenzierte Programme (2 Jahre Präsenz):'
        : '8 лицензированных направлений обучения (2 года очно):'
    }\n${dirs}\n${BRAND_INFO.phones[0]}`;
  }

  if (asksDiploma) {
    if (language === 'uz') {
      return `Topex Texnikum 2022-yildan buyon rasmiy davlat litsenziyasi asosida ishlaydi (barcha 8 ta yo‘nalish qamrab olingan, 4 ta litsenziya skani saytda joylashtirilgan). Bitiruvchilarga davlat namunasidagi diplom beriladi.`;
    }
    if (language === 'de') {
      return `Topex Texnikum arbeitet seit 2022 mit staatlicher Lizenz für alle 8 Fachrichtungen (4 Lizenzscans auf der Website). Absolventen erhalten ein staatliches Diplom.`;
    }
    return `Topex Texnikum работает с 2022 года по государственной лицензии на все 8 направлений (4 скана размещены на сайте). Выпускники получают диплом государственного образца.`;
  }

  if (language === 'uz') {
    return `Topex Texnikum — Toshkentdagi xususiy oflayn-texnikum (2022-yildan buyon, 700+ o‘quvchi, 50+ o‘qituvchi, 4 ta filial).\n• 8 ta yo‘nalish, 2 yil o‘qish, davlat diplomi.\n• O‘qish: ${PRICING_DATA.tuitionMonthlyUzs} so‘m/oy · Yotoqxona: ${PRICING_DATA.dormMonthlyUzs} so‘m/oy.\n• Aloqa: ${BRAND_INFO.phones.join(', ')} (${BRAND_INFO.schedule}).`;
  }
  if (language === 'de') {
    return `Topex Texnikum ist ein privates Präsenz-Technikum in Taschkent (seit 2022, 700+ Studierende, 50+ Dozenten, 4 Standorte).\n• 8 Programme, 2 Jahre Studium, staatliches Diplom.\n• Studium: ${PRICING_DATA.tuitionMonthlyUzs} UZS/Monat · Wohnheim: ${PRICING_DATA.dormMonthlyUzs} UZS/Monat.\n• Kontakt: ${BRAND_INFO.phones.join(', ')} (${BRAND_INFO.schedule}).`;
  }
  return `Topex Texnikum — частный офлайн-техникум в Ташкенте (с 2022 года, 700+ учеников, 50+ преподавателей-практиков, 4 филиала).\n• 8 направлений по гослицензии, 2 года очно, диплом государственного образца.\n• Обучение: ${PRICING_DATA.tuitionMonthlyUzs} сум/мес · Общежитие: ${PRICING_DATA.dormMonthlyUzs} сум/мес.\n• Приёмная комиссия: ${BRAND_INFO.phones.join(', ')} (${BRAND_INFO.schedule}).`;
}

async function callPublicPollinationsFallback(
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
  userInput: string,
  language: Language
): Promise<string | null> {
  const anonCooldown = checkCooldown('pollinations-anon');
  if (!anonCooldown.allowed) {
    return null;
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 14000);
  try {
    markCooldown('pollinations-anon', ANON_POLLINATIONS_COOLDOWN_MS);
    const res = await fetch('https://text.pollinations.ai/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'openai',
        messages: [
          {
            role: 'system',
            content: `${STATIC_SYSTEM_PROMPT}\nЯзык ответа: ${language === 'uz' ? 'узбекский (латиница)' : language === 'de' ? 'немецкий' : 'русский'}.`,
          },
          ...history,
          { role: 'user', content: userInput },
        ],
      }),
    });

    if (!res.ok) return null;

    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const text = json?.choices?.[0]?.message?.content?.trim();
      return text || null;
    }
    const raw = (await res.text()).trim();
    return raw || null;
  } catch {
    return null;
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

  const recentHistory = sanitizeHistoryForOpenAI(history);

  const chatEndpoint = resolveApiEndpoint('/api/chat');
  try {
    const res = await fetch(chatEndpoint, {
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
        return data.reply.replace(/\*\*/g, '').trim();
      }
    }
  } catch {
    // Fall through cleanly
  }

  const liveReply = await callPublicPollinationsFallback(recentHistory, sanitizedInput, language);
  if (liveReply) {
    return liveReply.replace(/\*\*/g, '').trim();
  }

  return buildVerifiedFallbackReply(sanitizedInput, language);
}
