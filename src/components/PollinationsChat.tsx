import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, RotateCcw, Send, Trash2, X } from 'lucide-react';
import { BRAND_INFO } from '@/src/data/topexData';
import { askPollinationsAdvisor } from '@/src/services/pollinations';
import { BLUEPRINT_LIMITS, checkCooldown, markCooldown, sanitizePlainText } from '@/src/security/validation';
import type { ChatMessage, Language } from '@/src/types';

interface PollinationsChatProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  language: Language;
}

const QUICK_PROMPTS: Record<Language, string[]> = {
  ru: [
    'Сколько стоит обучение и общежитие?',
    'Какие экзамены при поступлении?',
    'Где находится Германский техникум?',
    'Какие 8 направлений есть?',
  ],
  uz: [
    'O‘qish va yotoqxona narxi qancha?',
    'Kirish imtihonida qaysi fanlar bor?',
    'Germaniya texnikumi qayerda joylashgan?',
    '8 ta yo‘nalish haqida aytib bering',
  ],
  en: [
    'What is the tuition and dormitory cost?',
    'What are the entrance exam subjects?',
    'Where is the German Technical College?',
    'List all 8 study programs',
  ],
};

function getWelcomeText(language: Language): string {
  if (language === 'uz') {
    return 'Assalomu alaykum! Men Topex Texnikum qabul komissiyasining AI-maslahatchisiman. 8 ta yo‘nalish, narxlar, yotoqxona, imtihonlar yoki filiallar haqida so‘rashingiz mumkin.';
  }
  if (language === 'en') {
    return 'Hello! I am the Topex Texnikum AI admissions advisor. Ask about our 8 programs, tuition, dormitory, entrance exams, or Tashkent campuses.';
  }
  return 'Здравствуйте! Я AI-консультант приёмной комиссии Topex Texnikum. Спросите о 8 направлениях, стоимости обучения, общежитии, экзаменах или филиалах.';
}

export function PollinationsChat({ isOpen, onToggle, language }: PollinationsChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: getWelcomeText(language),
      createdAt: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const sendPrompt = async (rawPrompt: string) => {
    const clean = sanitizePlainText(rawPrompt, BLUEPRINT_LIMITS.chatMessageMax);
    if (!clean || loading) return;

    const cooldown = checkCooldown('ai-chat');
    if (!cooldown.allowed) return;
    markCooldown('ai-chat', 1500);

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: clean,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLastFailedPrompt(null);
    setLoading(true);

    try {
      const reply = await askPollinationsAdvisor(messages, clean, language);
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: reply,
          createdAt: Date.now(),
        },
      ]);
    } catch {
      setLastFailedPrompt(clean);
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          isError: true,
          content:
            language === 'ru'
              ? `Не удалось получить ответ от сервиса Pollinations.ai. Повторите запрос или позвоните в приёмную комиссию: ${BRAND_INFO.phones[0]}`
              : language === 'uz'
              ? `Pollinations.ai xizmatidan javob olib bo‘lmadi. Qayta urinib ko‘ring yoki qabul komissiyasiga qo‘ng‘iroq qiling: ${BRAND_INFO.phones[0]}`
              : `Could not reach Pollinations.ai right now. Please retry or call admissions: ${BRAND_INFO.phones[0]}`,
          createdAt: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  const handleClear = () => {
    setLastFailedPrompt(null);
    setMessages([
      {
        id: `welcome_${Date.now()}`,
        role: 'assistant',
        content: getWelcomeText(language),
        createdAt: Date.now(),
      },
    ]);
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label={
            language === 'ru'
              ? 'Открыть AI-консультанта'
              : language === 'uz'
              ? 'AI-maslahatchini ochish'
              : 'Open AI Advisor'
          }
          className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-xl bg-[#0F172A] px-4 text-sm font-medium text-white shadow-lg transition-transform duration-150 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <MessageSquare className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {language === 'ru'
              ? 'AI-консультант'
              : language === 'uz'
              ? 'AI-maslahatchi'
              : 'AI Advisor'}
          </span>
        </button>
      )}

      {isOpen && (
        <aside
          role="dialog"
          aria-label="Topex AI Advisor"
          className="fixed inset-0 z-50 flex flex-col bg-white sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[560px] sm:w-[400px] sm:overflow-hidden sm:rounded-xl sm:border sm:border-slate-200 sm:shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F172A] px-4 py-3 text-white">
            <div>
              <h3 className="font-display text-sm font-bold">
                {language === 'ru'
                  ? 'AI-консультант Topex'
                  : language === 'uz'
                  ? 'Topex AI-maslahatchi'
                  : 'Topex AI Advisor'}
              </h3>
              <p className="text-[11px] text-slate-300">
                Pollinations.ai · {BRAND_INFO.phones[0]}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClear}
                title={
                  language === 'ru'
                    ? 'Очистить историю'
                    : language === 'uz'
                    ? 'Tarixni tozalash'
                    : 'Clear chat'
                }
                aria-label="Clear chat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F8FA] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1D4ED8] text-white'
                      : msg.isError
                      ? 'border border-amber-200 bg-amber-50 text-amber-900'
                      : 'border border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-500">
                  {language === 'ru'
                    ? 'Печатает ответ...'
                    : language === 'uz'
                    ? 'Javob yozilmoqda...'
                    : 'Typing response...'}
                </div>
              </div>
            )}

            {lastFailedPrompt && !loading && (
              <button
                type="button"
                onClick={() => void sendPrompt(lastFailedPrompt)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>
                  {language === 'ru'
                    ? 'Повторить запрос'
                    : language === 'uz'
                    ? 'Qayta urinish'
                    : 'Retry'}
                </span>
              </button>
            )}

            <div ref={scrollEndRef} />
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2">
            {QUICK_PROMPTS[language].map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendPrompt(prompt)}
                className="shrink-0 whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input
              type="text"
              value={input}
              maxLength={BLUEPRINT_LIMITS.chatMessageMax}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === 'ru'
                  ? 'Задайте вопрос о поступлении...'
                  : language === 'uz'
                  ? 'Qabul bo‘yicha savol bering...'
                  : 'Ask an admission question...'
              }
              className="min-h-[42px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
