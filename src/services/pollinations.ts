import { BRANCHES, BRAND_INFO, DIRECTIONS, PRICING_DATA } from '@/src/data/topexData';
import {
  BLUEPRINT_LIMITS,
  checkCooldown,
  hasExpressApiBackend,
  markCooldown,
  sanitizePlainText,
} from '@/src/security/validation';
import type { ChatMessage, Language } from '@/src/types';

const STATIC_SYSTEM_PROMPT = `Ты — официальный приёмный консультант частного офлайн-техникума Topex Texnikum (Ташкент, Узбекистан). Отвечай кратко, по фактам и на языке вопроса (RU/UZ/EN).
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

  // OpenAI-compatible endpoints reject conversations starting with an assistant turn after system
  while (filtered.length > 0 && filtered[0].role !== 'user') {
    filtered.shift();
  }
  return filtered;
}

function buildVerifiedFallbackReply(userInput: string, language: Language): string {
  const q = userInput.toLowerCase();

  const asksPrice =
    /стоим|цен|оплат|контракт|сумм|общежит|грант|нарх|to‘lov|tolov|yotoqxona|pul|price|tuition|cost|dorm|fee|grant|scholarship/.test(
      q
    );
  const asksExams =
    /экзамен|тест|поступ|прием|приём|предмет|документ|имтиҳон|imtihon|qabul|hujjat|exam|admiss|apply|subject/.test(
      q
    );
  const asksGerman =
    /герман|немец|deggendorf|telc|dual|germaniya|nemis|german/.test(q);
  const asksBranches =
    /адрес|филиал|где|локац|карт|чиланзар|сергели|юнусабад|manzil|filial|qayer|branch|campus|location|where|tashkent/.test(
      q
    );
  const asksDirections =
    /направлен|факультет|професс|специальност|программ|дизайн|банк|лабор|маркетинг|отел|yo‘nalish|yonalish|fakultet|program|direction|major|course/.test(
      q
    );
  const asksDiploma =
    /лиценз|диплом|госуд|диплом|официаль|признан|litsenziya|diplom|davlat|license|diploma|state|accredit/.test(
      q
    );

  if (asksPrice) {
    if (language === 'uz') {
      return `Topex Texnikum o‘qish va yotoqxona narxlari:\n• O‘qish: ${PRICING_DATA.tuitionMonthlyUzs} so‘m/oy (${PRICING_DATA.tuitionYearlyUzs} so‘m/yil).\n• Yotoqxona: ${PRICING_DATA.dormMonthlyUzs} so‘m/oy (${PRICING_DATA.dormYearlyUzs} so‘m/yil).\n• O‘qish muddati: ${PRICING_DATA.studyDurationYears} yil (kunduzgi).\nQabul bo‘limi: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'en') {
      return `Topex Texnikum tuition and dormitory fees:\n• Tuition: ${PRICING_DATA.tuitionMonthlyUzs} UZS/month (${PRICING_DATA.tuitionYearlyUzs} UZS/year).\n• Dormitory: ${PRICING_DATA.dormMonthlyUzs} UZS/month (${PRICING_DATA.dormYearlyUzs} UZS/year).\n• Program length: ${PRICING_DATA.studyDurationYears} years full-time on campus.\nAdmissions: ${BRAND_INFO.phones[0]}`;
    }
    return `Стоимость обучения и общежития в Topex Texnikum:\n• Обучение: ${PRICING_DATA.tuitionMonthlyUzs} сум/мес (${PRICING_DATA.tuitionYearlyUzs} сум/год).\n• Общежитие: ${PRICING_DATA.dormMonthlyUzs} сум/мес (${PRICING_DATA.dormYearlyUzs} сум/год).\n• Срок обучения: ${PRICING_DATA.studyDurationYears} года очно, доступны гранты при зачислении.\nПриёмная комиссия: ${BRAND_INFO.phones[0]}`;
  }

  if (asksExams) {
    if (language === 'uz') {
      return `Kirish imtihoni yozma shaklda matematika va ona tili fanlaridan (o‘zbek yoki rus tilida) o‘tkaziladi. Natijalar 3 ish kuni ichida e’lon qilinadi. Kursdan kursga o‘tish imtihonlari ham yozma shaklda. Asosiy qabul may–sentabr oylarida, ariza esa yil davomida qabul qilinadi. Tel: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'en') {
      return `The entrance exam is written in Mathematics and Native Language (available in Uzbek or Russian), with results announced within 3 business days. Course-to-course promotion exams are also written. Main intake is May–September, with applications open year-round. Tel: ${BRAND_INFO.phones[0]}`;
    }
    return `Вступительный экзамен проводится письменно по математике и родному языку (на узбекском или русском языке по выбору), результаты объявляются в течение 3 рабочих дней. Переводные экзамены с курса на курс также письменные. Активный набор — с мая по сентябрь, заявки принимаются круглый год. Тел: ${BRAND_INFO.phones[0]}`;
  }

  if (asksGerman) {
    const germanBranch = BRANCHES.find((b) => b.id === 'german');
    if (language === 'uz') {
      return `Germaniya texnikumi Yunusobod tumanida (${germanBranch?.address || 'Bog‘ishamol, 276'}) joylashgan. Hamkorlar: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs va telc. Batafsil ma’lumot: ${BRAND_INFO.phones[0]}`;
    }
    if (language === 'en') {
      return `The German Technical College is located in Yunusabad (${germanBranch?.address || 'Bogishamol 276, Tashkent'}). Partners include THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs, and telc. Admissions: ${BRAND_INFO.phones[0]}`;
    }
    return `Германский техникум (приоритетный трек) расположен в Юнусабаде по адресу: ${germanBranch?.address || 'ул. Богишамол, 276'}. Международные партнёры: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs и telc. Телефон: ${BRAND_INFO.phones[0]}`;
  }

  if (asksBranches) {
    const list = BRANCHES.map((b) => `• ${b.name[language]}: ${b.address}`).join('\n');
    return `${
      language === 'uz'
        ? 'Topex Texnikum filiallari (Toshkent):'
        : language === 'en'
        ? 'Topex Texnikum Tashkent locations:'
        : 'Филиалы Topex Texnikum в Ташкенте:'
    }\n${list}\n${BRAND_INFO.schedule} · ${BRAND_INFO.phones.join(' · ')}`;
  }

  if (asksDirections) {
    const dirs = DIRECTIONS.map((d) => `${d.code}. ${d.title[language]}`).join('\n');
    return `${
      language === 'uz'
        ? '8 ta litsenziyalangan yo‘nalish (2 yil kunduzgi):'
        : language === 'en'
        ? '8 state-licensed programs (2 years on campus):'
        : '8 лицензированных направлений обучения (2 года очно):'
    }\n${dirs}\n${BRAND_INFO.phones[0]}`;
  }

  if (asksDiploma) {
    if (language === 'uz') {
      return `Topex Texnikum 2022-yildan buyon rasmiy davlat litsenziyasi asosida ishlaydi (barcha 8 ta yo‘nalish qamrab olingan, 4 ta litsenziya skani saytda joylashtirilgan). Bitiruvchilarga davlat namunasidagi diplom beriladi.`;
    }
    if (language === 'en') {
      return `Topex Texnikum operates under an official state license (since 2022) covering all 8 programs, with 4 license scans published on the website. Graduates receive a state-standard diploma.`;
    }
    return `Topex Texnikum работает с 2022 года по государственной лицензии на все 8 направлений (4 скана размещены в разделе «Преимущества»). Выпускники получают диплом государственного образца.`;
  }

  if (language === 'uz') {
    return `Topex Texnikum — Toshkentdagi xususiy oflayn-texnikum (2022-yildan buyon, 700+ o‘quvchi, 50+ o‘qituvchi, 4 ta filial).\n• 8 ta yo‘nalish, 2 yil o‘qish, davlat diplomi.\n• O‘qish: ${PRICING_DATA.tuitionMonthlyUzs} so‘m/oy · Yotoqxona: ${PRICING_DATA.dormMonthlyUzs} so‘m/oy.\n• Aloqa: ${BRAND_INFO.phones.join(', ')} (${BRAND_INFO.schedule}).`;
  }
  if (language === 'en') {
    return `Topex Texnikum is a private on-campus technical college in Tashkent (est. 2022, 700+ students, 50+ practicing teachers, 4 campuses).\n• 8 programs, 2-year duration, state-standard diploma.\n• Tuition: ${PRICING_DATA.tuitionMonthlyUzs} UZS/mo · Dormitory: ${PRICING_DATA.dormMonthlyUzs} UZS/mo.\n• Contact: ${BRAND_INFO.phones.join(', ')} (${BRAND_INFO.schedule}).`;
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
            content: `${STATIC_SYSTEM_PROMPT}\nЯзык ответа: ${language === 'uz' ? 'узбекский' : language === 'en' ? 'английский' : 'русский'}.`,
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

  // Only call /api/chat when Express backend is present (avoids 405 errors on static GitHub Pages)
  if (hasExpressApiBackend()) {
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
      // Fall through cleanly
    }
  }

  const liveReply = await callPublicPollinationsFallback(recentHistory, sanitizedInput, language);
  if (liveReply) {
    return liveReply;
  }

  return buildVerifiedFallbackReply(sanitizedInput, language);
}
