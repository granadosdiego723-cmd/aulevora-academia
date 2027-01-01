import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, Send, Sparkles, X } from 'lucide-react';
import { COURSES, getCourseById } from '../data/academyData';
import type { AssistantMessage, LegalDocSlug } from '../types/academy';
import {
  fetchAssistantStatus,
  sendAssistantMessage,
  type AssistantStatusResponse,
} from '../services/assistantService';

interface AssistantPanelProps {
  mode: 'page' | 'drawer';
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
  onClose?: () => void;
  onSelectCourse: (courseId: string) => void;
  onGoToAdmissions: () => void;
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
  onGoToContact?: () => void;
}

const STARTER_PROMPTS = [
  `Preséntame AULEVORA — Academia Digital y sus ${COURSES.length} programas`,
  'Quiero empezar desde cero con Inteligencia Artificial',
  '¿Qué programas iniciales hay en diseño o creación de video?',
  '¿Cómo funcionan las clases durante 3 sábados y el pago de $250 MXN?',
];

export function AssistantPanel({
  mode,
  initialPrompt,
  onClearInitialPrompt,
  onClose,
  onSelectCourse,
  onGoToAdmissions,
  onOpenLegalDoc,
  onGoToContact,
}: AssistantPanelProps) {
  const [status, setStatus] = useState<AssistantStatusResponse | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        `Hola. Soy el Asistente de AULEVORA — Academia Digital. Puedo orientarte sobre nuestros ${COURSES.length} programas guiados durante 3 sábados (2 módulos por sábado, $250 MXN cada uno) con respaldo en plataforma y cómo inscribirte para recibir tu fecha de inicio dentro del curso.`,
      timestamp: 'Ahora',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const consumedPromptRef = useRef<string | null>(null);

  useEffect(() => {
    fetchAssistantStatus()
      .then(setStatus)
      .catch(() => {
        setStatus({ configured: false, mode: 'demo', model: 'gemini-helium' });
      });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending]);

  const handleSend = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

    setErrorMessage(null);
    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setSending(true);

    try {
      const historyPayload = nextHistory
        .filter((m) => m.id !== 'welcome')
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await sendAssistantMessage(trimmed, historyPayload.slice(0, -1));

      const assistantMsg: AssistantMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        mode: res.mode,
        recommendedCourseIds: res.recommendedCourseIds,
        timestamp: new Date().toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'No se pudo obtener respuesta del Asistente AULEVORA.'
      );
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && consumedPromptRef.current !== initialPrompt) {
      consumedPromptRef.current = initialPrompt;
      void handleSend(initialPrompt);
      onClearInitialPrompt?.();
    }
  }, [initialPrompt, onClearInitialPrompt]);

  const isDrawer = mode === 'drawer';

  return (
    <div
      className={
        isDrawer
          ? 'flex flex-col h-full bg-[#090B14] border-l border-[rgba(244,245,250,0.12)]'
          : 'max-w-[1040px] mx-auto px-5 sm:px-8 py-14 space-y-8'
      }
    >
      {/* Header */}
      <div
        className={
          isDrawer
            ? 'px-5 py-4 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-4'
            : 'pb-8 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-end justify-between gap-4'
        }
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#00E5FF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Asistente AULEVORA ·{' '}
              {status?.configured
                ? 'Orientación académica activa'
                : 'Guía académica institucional'}
            </span>
          </div>
          <h1
            className={`font-display font-semibold text-[#F4F5FA] ${
              isDrawer ? 'text-lg' : 'text-3xl sm:text-4xl'
            }`}
          >
            Orientación académica inteligente
          </h1>
        </div>

        {isDrawer && onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar asistente"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#101426] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToAdmissions}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00E5FF] hover:text-[#F4F5FA] whitespace-nowrap cursor-pointer"
          >
            Ir a Inscripciones
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Chat Viewport */}
      <div
        className={
          isDrawer
            ? 'flex-1 flex flex-col min-h-0'
            : 'bg-[#101426] hairline-border rounded-xl flex flex-col h-[600px]'
        }
      >
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5"
          aria-live="polite"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col gap-2 ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[88%] rounded-xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#7653D6] text-[#F4F5FA]'
                    : 'bg-[#151B32] text-[#F4F5FA] hairline-border'
                }`}
              >
                {msg.content}
              </div>

              {msg.recommendedCourseIds && msg.recommendedCourseIds.length > 0 && (
                <div className="flex flex-wrap gap-2 max-w-[90%]">
                  {msg.recommendedCourseIds.map((cid) => {
                    const course = getCourseById(cid);
                    if (!course) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => {
                          onSelectCourse(cid);
                          onClose?.();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-[#090B14] hover:bg-[#171E38] text-[#00E5FF] hairline-border transition-colors cursor-pointer"
                      >
                        <span className="font-mono-tabular">{course.code}</span>
                        <span>{course.title}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              )}

              <span className="font-mono-tabular text-[11px] text-[#9BA3BE]/75 px-1">
                {msg.role === 'user' ? 'Tú' : 'Asistente AULEVORA'} · {msg.timestamp}
              </span>
            </div>
          ))}

          {sending && (
            <div className="inline-flex items-center gap-2 text-xs text-[#9BA3BE] px-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00E5FF]" />
              Consultando catálogo y generando orientación...
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#FF8A8A]"
            >
              {errorMessage}
            </div>
          )}
        </div>

        {/* Starter Prompts */}
        <div className="px-5 py-3 border-t border-[rgba(244,245,250,0.08)] flex flex-wrap gap-2">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={sending}
              onClick={() => void handleSend(prompt)}
              className="px-3 py-1.5 text-xs text-[#9BA3BE] hover:text-[#F4F5FA] bg-[#090B14] hairline-border rounded-lg transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend(input);
          }}
          className="p-4 border-t border-[rgba(244,245,250,0.09)] flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1200}
            placeholder="Pregunta por programas, temarios, precio ($250 MXN) o acceso..."
            aria-label="Escribe tu consulta para el Asistente AULEVORA"
            className="flex-1 px-4 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] placeholder:text-[#9BA3BE]/70 hairline-border"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            aria-label="Enviar mensaje"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-50 text-[#F4F5FA] transition-colors shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* AI Legal Transparency & Sensitive Data Notice */}
        <div className="px-4 py-2.5 bg-[#090B14] border-t border-[rgba(244,245,250,0.08)] text-[11px] text-[#9BA3BE] leading-relaxed space-y-1">
          <p>
            El Asistente AULEVORA es un sistema automatizado informativo y puede contener imprecisiones. No compartas datos sensibles, bancarios, contraseñas, CURP ni documentos de identidad.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {onOpenLegalDoc && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onOpenLegalDoc('aviso-inteligencia-artificial');
                  }}
                  className="text-[#00E5FF] hover:underline cursor-pointer"
                >
                  Aviso de Uso de IA
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onOpenLegalDoc('aviso-privacidad-simplificado');
                  }}
                  className="text-[#00E5FF] hover:underline cursor-pointer"
                >
                  Aviso de Privacidad
                </button>
              </>
            )}
            {onGoToContact && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onGoToContact();
                  }}
                  className="text-[#C83DFF] hover:underline cursor-pointer"
                >
                  Solicitar atención humana
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
