import { answerFromKnowledge } from './knowledge';

export interface Message {
  text: string;
  isBot: boolean;
}

async function askServer(messages: Message[]): Promise<string | null> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages.slice(-20) }),
      signal: AbortSignal.timeout(25_000)
    });
    if (!res.ok) return null;
    const { reply } = await res.json();
    return typeof reply === 'string' && reply ? reply : null;
  } catch {
    return null;
  }
}

/** Ask Med. Falls back to the built-in answers when the AI service is unavailable. */
export async function askMed(
  messages: Message[],
  uiLang: 'en' | 'fr',
  onChunk: (text: string) => void
): Promise<void> {
  const question = messages[messages.length - 1]?.text ?? '';
  const reply = (await askServer(messages)) ?? answerFromKnowledge(question, uiLang);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onChunk(reply);
    return;
  }
  // Typewriter effect, which also drives Med's talking animation
  for (let i = 4; i < reply.length; i += 4) {
    onChunk(reply.slice(0, i));
    await new Promise((resolve) => setTimeout(resolve, 18));
  }
  onChunk(reply);
}
