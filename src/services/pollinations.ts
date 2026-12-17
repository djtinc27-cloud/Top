import { BLUEPRINT_LIMITS, sanitizePlainText } from '@/src/security/validation';
import type { ChatMessage, Language } from '@/src/types';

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

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: sanitizedInput,
      history: recentHistory,
      language,
    }),
  });

  if (!res.ok) {
    throw new Error(`Proxy error ${res.status}`);
  }

  const data = (await res.json()) as { reply?: string };
  if (typeof data.reply === 'string' && data.reply.trim()) {
    return data.reply.trim();
  }

  throw new Error('Empty assistant reply');
}
