import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

const ROLE_PRESETS = [
  'Asesor editorial especializado en comunicación clara',
  'Tutor de física para estudiantes de preparatoria',
  'Analista de operaciones para pequeña empresa en México',
  'Especialista en síntesis de literatura técnica',
];

const FORMAT_OPTIONS = [
  'Tabla comparativa con criterios verificables',
  'Lista numerada de pasos accionables',
  'Resumen ejecutivo en máximo 5 viñetas',
  'Explicación escalonada (básico -> ejemplo -> límite)',
];

const VERIFICATION_OPTIONS = [
  'Separar hechos verificables de supuestos y marcar cualquier duda',
  'Indicar qué fuente oficial debe consultarse para confirmar datos',
  'Listar 3 errores frecuentes o sesgos que podrían afectar la respuesta',
];

export function AiPromptLab({ accentHex = '#60A5FA' }: { accentHex?: string }) {
  const [role, setRole] = useState(ROLE_PRESETS[0]);
  const [task, setTask] = useState('Explicar cómo detectar alucinaciones en respuestas de modelos de lenguaje');
  const [context, setContext] = useState('Audiencia principiante en español, sin conocimientos de programación.');
  const [format, setFormat] = useState(FORMAT_OPTIONS[0]);
  const [constraints, setConstraints] = useState('Máximo 250 palabras, lenguaje directo y sin inventar estadísticas.');
  const [antiHallucination, setAntiHallucination] = useState(true);
  const [verification, setVerification] = useState(VERIFICATION_OPTIONS[0]);

  const handleReset = () => {
    setRole(ROLE_PRESETS[0]);
    setTask('Explicar cómo detectar alucinaciones en respuestas de modelos de lenguaje');
    setContext('Audiencia principiante en español, sin conocimientos de programación.');
    setFormat(FORMAT_OPTIONS[0]);
    setConstraints('Máximo 250 palabras, lenguaje directo y sin inventar estadísticas.');
    setAntiHallucination(true);
    setVerification(VERIFICATION_OPTIONS[0]);
  };

  const { promptText, score, feedback } = useMemo(() => {
    const parts: string[] = [];
    if (role.trim()) parts.push(`ROL: Actúa como ${role.trim()}.`);
    if (task.trim()) parts.push(`TAREA: ${task.trim()}.`);
    if (context.trim()) parts.push(`CONTEXTO: ${context.trim()}`);
    if (format.trim()) parts.push(`FORMATO DE SALIDA: ${format.trim()}.`);
    if (constraints.trim()) parts.push(`RESTRICCIONES: ${constraints.trim()}`);
    if (antiHallucination) {
      parts.push(
        `CONTROL DE FIABILIDAD: ${verification.trim()}. Si desconoces un dato o no puedes confirmarlo, dilo explícitamente en lugar de suponerlo.`
      );
    }

    let total = 0;
    const items: LabFeedbackItem[] = [];

    if (role.trim().length >= 15) {
      total += 18;
      items.push({
        tone: 'optimal',
        title: 'Rol delimitado con claridad',
        explanation: 'Definir perspectiva y nivel de dominio acota vocabulario y criterio técnico desde la primera línea.',
      });
    } else {
      items.push({
        tone: 'improve',
        title: 'Rol ausente o demasiado corto',
        explanation: 'Agrega un rol concreto (quién responde y para qué disciplina) para evitar respuestas genéricas.',
      });
    }

    if (task.trim().length >= 25) {
      total += 24;
      items.push({
        tone: 'optimal',
        title: 'Objetivo específico',
        explanation: 'Tu instrucción principal tiene suficiente contexto de acción para reducir ambigüedad.',
      });
    } else {
      total += 8;
      items.push({
        tone: 'improve',
        title: 'Tarea poco detallada',
        explanation: 'Describe verbo, objeto y propósito (mín. 25 caracteres) para obtener un resultado útil al primer intento.',
      });
    }

    if (context.trim().length >= 20) {
      total += 18;
    } else {
      items.push({
        tone: 'improve',
        title: 'Falta audiencia o situación real',
        explanation: 'Indica quién leerá la respuesta o en qué escenario se usará para ajustar profundidad y ejemplos.',
      });
    }

    if (constraints.trim().length >= 15) {
      total += 16;
      items.push({
        tone: 'good',
        title: 'Límites operativos activos',
        explanation: 'Acotar extensión, tono o exclusiones reduce ruido y controla la carga cognitiva de la salida.',
      });
    } else {
      items.push({
        tone: 'improve',
        title: 'Sin restricciones de longitud o tono',
        explanation: 'Sin límites, un LLM tiende a producir párrafos largos y relleno innecesario.',
      });
    }

    if (antiHallucination) {
      total += 24;
      items.push({
        tone: 'optimal',
        title: 'Salvaguarda anti-alucinación activa',
        explanation: 'Exigir distinción entre hechos verificables y dudas reduce afirmaciones inventadas con tono seguro.',
      });
    } else {
      items.push({
        tone: 'improve',
        title: 'Riesgo de alucinación no mitigado',
        explanation: 'Activa la cláusula de verificación para obligar al modelo a señalar vacíos de información.',
      });
    }

    return {
      promptText: parts.join('\n\n'),
      score: Math.min(100, total),
      feedback: items.slice(0, 3),
    };
  }, [role, task, context, format, constraints, antiHallucination, verification]);

  return (
    <InteractiveLabShell
      courseCode="AU-AI-101"
      labTitle="Constructor Modular de Prompts con Diagnóstico"
      subtitle="Ensambla una instrucción profesional por bloques (rol, tarea, contexto, formato, restricciones y verificación) y observa en vivo cómo mejora su fiabilidad."
      instructions="Edita los campos o cambia presets y activa/desactiva la salvaguarda anti-alucinación para comparar el puntaje."
      pedagogicalPrinciple="Andamiaje de Vygotsky y Carga Cognitiva de Sweller"
      skillTrained="Formulación estructurada de instrucciones verificables para modelos de lenguaje."
      pedagogicalExplanation="Dividir el prompt en bloques discretos reduce la carga cognitiva y guía paso a paso al estudiante hasta interiorizar el estándar de verificación."
      accentHex={accentHex}
      score={score}
      outputTitle="Prompt estructurado listo para copiar"
      outputText={promptText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Rol o perspectiva del modelo</span>
          <select
            value={ROLE_PRESETS.includes(role) ? role : ''}
            onChange={(e) => e.target.value && setRole(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
          >
            {ROLE_PRESETS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="O escribe un rol personalizado..."
            className="w-full rounded-lg bg-[#0B1124] border border-[rgba(244,245,250,0.1)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] placeholder:text-[#7D87A8] focus:outline-none focus:border-[#60A5FA]"
          />
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Formato de salida esperado</span>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
          >
            {FORMAT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2.5 pt-1.5 text-xs text-[#E8ECFA] cursor-pointer">
            <input
              type="checkbox"
              checked={antiHallucination}
              onChange={(e) => setAntiHallucination(e.target.checked)}
              className="w-4 h-4 rounded accent-[#60A5FA]"
            />
            Incluir cláusula anti-alucinación y verificación
          </label>
        </label>

        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs font-medium text-[#CBD2E8]">Tarea concreta</span>
          <textarea
            rows={2}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
          />
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Contexto y audiencia</span>
          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
          />
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Restricciones (longitud, tono, límites)</span>
          <input
            type="text"
            value={constraints}
            onChange={(e) => setConstraints(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
          />
        </label>

        {antiHallucination && (
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-medium text-[#CBD2E8]">Criterio de verificación</span>
            <select
              value={verification}
              onChange={(e) => setVerification(e.target.value)}
              className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA] focus:outline-none focus:border-[#60A5FA]"
            >
              {VERIFICATION_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </InteractiveLabShell>
  );
}
