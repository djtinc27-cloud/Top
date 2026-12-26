import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, RotateCcw, Send, Trash2, X } from 'lucide-react';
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
  de: [
    'Wie hoch sind Studien- und Wohnheimgebühren?',
    'Welche Fächer umfasst die Aufnahmeprüfung?',
    'Wo liegt das Deutsche Technikum?',
    'Welche 8 Fachrichtungen gibt es?',
  ],
};

function getWelcomeText(language: Language): string {
  if (language === 'uz') {
    return 'Assalomu alaykum! Men Topex Texnikum qabul komissiyasining AI-maslahatchisiman. 8 ta yo‘nalish, narxlar, yotoqxona, imtihonlar yoki filiallar haqida so‘rashingiz mumkin.';
  }
  if (language === 'de') {
    return 'Guten Tag! Ich bin der KI-Berater von Topex Texnikum. Fragen Sie mich gerne zu unseren 8 Programmen, Gebühren, Wohnheim, Prüfungen oder unseren 4 Standorten in Taschkent.';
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
            language === 'uz'
              ? 'Javob olib bo‘lmadi. Qayta urinib ko‘ring yoki yuqori paneldagi «Qo‘ng‘iroq» tugmasi orqali bog‘laning.'
              : language === 'de'
              ? 'Antwort momentan nicht verfügbar. Bitte versuchen Sie es erneut oder nutzen Sie den Button „Anrufen“.'
              : 'Не удалось получить ответ. Повторите запрос или нажмите кнопку «Позвонить» в верхней панели.',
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
            language === 'uz'
              ? 'AI-maslahatchini ochish'
              : language === 'de'
              ? 'KI-Berater öffnen'
              : 'Открыть AI-консультанта'
          }
          className="btn-press fixed bottom-6 right-6 z-40 hidden h-12 items-center gap-2 rounded-full bg-[#1D1D1F] px-5 text-[14px] font-medium text-white shadow-lg hover:bg-[#0071E3] md:inline-flex"
        >
          <MessageSquare className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">
            {language === 'uz'
              ? 'AI-maslahatchi'
              : language === 'de'
              ? 'KI-Berater'
              : 'AI-консультант'}
          </span>
        </button>
      )}

      {isOpen && (
        <aside
          role="dialog"
          aria-label="Topex AI Advisor"
          className="fixed inset-0 z-50 flex flex-col bg-white sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:w-[392px] sm:overflow-hidden sm:rounded-[20px] sm:shadow-2xl sm:ring-1 sm:ring-black/[0.08]"
        >
          <div className="flex items-center justify-between border-b border-black/[0.08] bg-white px-4 py-3">
            <div>
              <h3 className="text-[15px] font-semibold text-[#1D1D1F]">
                {language === 'uz'
                  ? 'Topex AI-maslahatchi'
                  : language === 'de'
                  ? 'Topex KI-Berater'
                  : 'AI-консультант Topex'}
              </h3>
              <p className="text-[12px] text-[#6E6E73]">Topex Texnikum · 24/7</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClear}
                title={
                  language === 'uz'
                    ? 'Tarixni tozalash'
                    : language === 'de'
                    ? 'Verlauf leeren'
                    : 'Очистить историю'
                }
                aria-label="Clear chat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F5F7] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[84%] whitespace-pre-line rounded-[16px] px-4 py-2 text-[14px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#0071E3] text-white'
                      : msg.isError
                      ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                      : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.04]'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-[16px] bg-white px-4 py-2 text-[13px] text-[#6E6E73] ring-1 ring-black/[0.04]">
                  {language === 'uz'
                    ? 'Javob yozilmoqda...'
                    : language === 'de'
                    ? 'Antwort wird erstellt...'
                    : 'Печатает ответ...'}
                </div>
              </div>
            )}

            {lastFailedPrompt && !loading && (
              <button
                type="button"
                onClick={() => void sendPrompt(lastFailedPrompt)}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-white px-3 py-2 text-[12px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#ECEEF2]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>
                  {language === 'uz'
                    ? 'Qayta urinish'
                    : language === 'de'
                    ? 'Erneut senden'
                    : 'Повторить запрос'}
                </span>
              </button>
            )}

            <div ref={scrollEndRef} />
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-black/[0.06] bg-white px-4 py-2">
            {QUICK_PROMPTS[language].map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendPrompt(prompt)}
                className="shrink-0 whitespace-nowrap rounded-[8px] bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2] disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="pb-safe flex items-center gap-2 border-t border-black/[0.06] bg-white p-3">
            <input
              type="text"
              value={input}
              maxLength={BLUEPRINT_LIMITS.chatMessageMax}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === 'uz'
                  ? 'Qabul bo‘yicha savol bering...'
                  : language === 'de'
                  ? 'Frage zur Bewerbung stellen...'
                  : 'Задайте вопрос о поступлении...'
              }
              className="h-11 flex-1 rounded-[12px] border border-black/[0.12] px-3 text-[14px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#0071E3] text-white hover:bg-[#0062C4] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
