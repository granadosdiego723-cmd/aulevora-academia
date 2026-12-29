export interface AssistantStatusResponse {
  configured: boolean;
  mode: 'gemini' | 'demo';
  model: string;
}

export interface AssistantChatResponse {
  reply: string;
  mode: 'gemini' | 'demo';
  recommendedCourseIds: string[];
  error?: string;
}

export interface ChatTurnInput {
  role: 'user' | 'assistant';
  content: string;
}

export async function fetchAssistantStatus(): Promise<AssistantStatusResponse> {
  const res = await fetch('/api/assistant/status');
  if (!res.ok) {
    throw new Error('No se pudo consultar el estado del asistente.');
  }
  return res.json() as Promise<AssistantStatusResponse>;
}

export async function sendAssistantMessage(
  message: string,
  history: ChatTurnInput[]
): Promise<AssistantChatResponse> {
  const res = await fetch('/api/assistant/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });

  const data = (await res.json()) as AssistantChatResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Ocurrió un error al consultar el Asistente AULEVORA.');
  }
  return data;
}
