import type { AIMessage, AIConversation } from '@/types';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

export interface ChatOptions {
  model: string;
  messages: { role: string; content: string }[];
  apiKey: string;
  onStream?: (chunk: string) => void;
}

export async function streamChat({ model, messages, apiKey, onStream }: ChatOptions): Promise<string> {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'BEGPT',
    },
    body: JSON.stringify({
      model: model === 'OpenRouter' ? 'openrouter/auto' : model,
      messages,
      stream: true,
    }),
  });

  if (!response.ok) throw new Error(`OpenRouter error: ${response.status}`);

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let fullContent = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const text = decoder.decode(value);
    const lines = text.split('\n').filter((l: string) => l.startsWith('data: '));

    for (const line of lines) {
      const json = line.replace('data: ', '');
      if (json === '[DONE]') continue;
      try {
        const parsed = JSON.parse(json);
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          fullContent += delta;
          onStream?.(delta);
        }
      } catch {
        // skip invalid JSON
      }
    }
  }

  return fullContent;
}
