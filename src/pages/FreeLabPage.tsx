import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Play, RotateCcw } from 'lucide-react';
import { COURSES, SCHOOLS } from '../data/academyData';
import type { SchoolId } from '../types/academy';
import { EDITORIAL_IMAGES, EditorialImageFrame } from '../components/MotionPrimitives';
import { copyTextToClipboard } from '../utils/clipboard';

interface FreeLabPageProps {
  onSelectCourse: (courseId: string) => void;
  onStartEnrollment: (courseId: string) => void;
}

type LabTab = 'prompt' | 'motion' | 'pathway';
type LearningGoal = 'Fundamentos esenciales' | 'Aplicación inmediata' | 'Evaluación y dominio práctico';

export function FreeLabPage({ onSelectCourse, onStartEnrollment }: FreeLabPageProps) {
  const [activeLab, setActiveLab] = useState<LabTab>('prompt');

  // Lab 1: Structured Prompt Architect
  const [promptRole, setPromptRole] = useState('Guía de aprendizaje práctico');
  const [promptGoal, setPromptGoal] = useState(
    'Organizar un plan semanal sencillo para empezar a usar inteligencia artificial desde cero'
  );
  const [promptAudience, setPromptAudience] = useState('Personas sin experiencia técnica previa');
  const [promptFormat, setPromptFormat] = useState<'Tabla semanal' | 'Lista accionable' | 'Guía paso a paso'>(
    'Tabla semanal'
  );
  const [includeGuardrails, setIncludeGuardrails] = useState(true);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const copyFeedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
    };
  }, []);

  const builtPrompt = useMemo(() => {
    const lines = [
      `ROL: Actúa como ${promptRole.trim() || 'especialista académico'}.`,
      `OBJETIVO: ${promptGoal.trim() || 'Define una propuesta clara y aplicable'}.`,
      `AUDIENCIA: ${promptAudience.trim() || 'Público general sin conocimientos previos'}.`,
      `FORMATO DE SALIDA: ${promptFormat}.`,
    ];
    if (includeGuardrails) {
      lines.push(
        'CRITERIOS DE CLARIDAD: Usa lenguaje cotidiano, incluye un ejercicio práctico sencillo por paso y señala qué verificar antes de aplicar el resultado.'
      );
    }
    return lines.join('\n');
  }, [promptRole, promptGoal, promptAudience, promptFormat, includeGuardrails]);

  const promptChecks = [
    { label: 'Rol definido', ok: promptRole.trim().length >= 5 },
    { label: 'Objetivo específico', ok: promptGoal.trim().length >= 15 },
    { label: 'Audiencia clara', ok: promptAudience.trim().length >= 5 },
    { label: 'Criterios de verificación', ok: includeGuardrails },
  ];

  // Lab 2: Visual & Motion Rhythm Explorer
  const [motionDuration, setMotionDuration] = useState(240);
  const [motionDistance, setMotionDistance] = useState(28);
  const [motionCurve, setMotionCurve] = useState<'expo' | 'standard' | 'crisp'>('expo');
  const [motionAccent, setMotionAccent] = useState<'#60A5FA' | '#3B82F6' | '#EF4444'>('#60A5FA');
  const [motionTrigger, setMotionTrigger] = useState(false);

  const curveCssMap = {
    expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    crisp: 'cubic-bezier(0.25, 1, 0.5, 1)',
  };

  // Lab 3: Starter Learning Pathway Simulator (anchored to the 9 official AULEVORA courses)
  const [targetSchool, setTargetSchool] = useState<SchoolId>('ai-technology');
  const [learningGoal, setLearningGoal] = useState<LearningGoal>('Fundamentos esenciales');
  const [weeklyHours, setWeeklyHours] = useState(4);

  const recommendedPathway = useMemo(() => {
    const schoolCourses = COURSES.filter((c) => c.schoolId === targetSchool);
    const otherCourses = COURSES.filter((c) => c.schoolId !== targetSchool);
    const orderedPool = [...schoolCourses, ...otherCourses];

    let selected = orderedPool.slice(0, 2);
    if (learningGoal === 'Fundamentos esenciales') {
      selected = orderedPool.slice(0, 2);
    } else if (learningGoal === 'Aplicación inmediata') {
      selected = [schoolCourses[0], orderedPool[1], orderedPool[2]].filter(Boolean);
    } else {
      selected = [schoolCourses[0], orderedPool[1], orderedPool[3], orderedPool[4]]
        .filter((c, idx, arr) => Boolean(c) && arr.findIndex((x) => x.id === c.id) === idx)
        .slice(0, 3);
    }

    const totalHours = selected.reduce((acc, c) => acc + c.totalHours, 0);
    const estimatedWeeks = Math.max(1, Math.ceil(totalHours / Math.max(weeklyHours, 2)));
    return { selected, totalHours, estimatedWeeks };
  }, [targetSchool, learningGoal, weeklyHours]);

  const handleCopyPrompt = async () => {
    const copied = await copyTextToClipboard(builtPrompt);
    setCopiedPrompt(copied);
    setCopyError(copied ? null : 'No se pudo copiar el prompt. Selecciona el texto y cópialo manualmente.');
    if (copyFeedbackTimerRef.current !== null) window.clearTimeout(copyFeedbackTimerRef.current);
    if (copied) {
      copyFeedbackTimerRef.current = window.setTimeout(() => {
        setCopiedPrompt(false);
        copyFeedbackTimerRef.current = null;
      }, 1800);
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      {/* Cinematic Free Lab Studio Hero */}
      <section className="space-y-6 pb-10 border-b border-[rgba(244,245,250,0.09)]">
        <div className="relative rounded-2xl overflow-hidden hairline-border group">
          <EditorialImageFrame
            src={EDITORIAL_IMAGES.freeLabStudio}
            alt="Laboratorio abierto de experimentación digital AULEVORA Free Lab"
            title="AULEVORA Free Lab"
            accentHex="#00E5FF"
            priority
            scrimVariant="left"
            className="h-[300px] sm:h-[340px] w-full"
          />
          <div className="absolute inset-0 flex items-end p-6 sm:p-10">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                AULEVORA Free Lab · Laboratorios abiertos sin requisitos previos
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                Experimenta nuestra forma de aprender en tiempo real
              </h1>
              <p className="text-sm sm:text-base text-[#F4F5FA]/82 leading-relaxed">
                Tres espacios interactivos abiertos a cualquier visitante. Ajusta parámetros, observa resultados al instante y descubre los 11 programas oficiales de AULEVORA conectados.
              </p>
            </div>
          </div>
        </div>

        {/* Lab Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 pt-2" role="tablist" aria-label="Laboratorios abiertos">
          {[
            { id: 'prompt' as LabTab, label: '01 · Constructor de Prompts' },
            { id: 'motion' as LabTab, label: '02 · Estudio Visual y Ritmo Digital' },
            { id: 'pathway' as LabTab, label: '03 · Simulador de Ruta Starter' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeLab === tab.id}
              onClick={() => setActiveLab(tab.id)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeLab === tab.id
                  ? 'nexus-btn-primary'
                  : 'nexus-surface-interactive text-[#9BA3BE] hover:text-[#F4F5FA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* LAB 01: PROMPT ARCHITECT */}
      {activeLab === 'prompt' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Output Stage (Left 7 cols) */}
          <div className="lg:col-span-7 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                  Instrucción estructurada lista para usar
                </p>
                <h2 className="font-display text-xl font-semibold text-[#F4F5FA] mt-1">
                  Vista previa del prompt
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#090B14] hover:bg-[#171E38] text-[#F4F5FA] hairline-border transition-colors cursor-pointer"
              >
                {copiedPrompt ? <Check className="w-3.5 h-3.5 text-[#00E5FF]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPrompt ? 'Copiado' : 'Copiar prompt'}
              </button>
            </div>
            {copyError && <p role="status" className="text-xs text-amber-300">{copyError}</p>}

            <pre className="p-5 rounded-lg bg-[#090B14] hairline-border font-mono-tabular text-xs sm:text-sm text-[#F4F5FA] whitespace-pre-wrap leading-relaxed">
              {builtPrompt}
            </pre>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {promptChecks.map((chk) => (
                <div
                  key={chk.label}
                  className="p-3 rounded-lg bg-[#090B14] hairline-border space-y-1"
                >
                  <p
                    className={`font-mono-tabular text-xs ${
                      chk.ok ? 'text-[#00E5FF]' : 'text-[#9BA3BE]'
                    }`}
                  >
                    {chk.ok ? 'OK · Activo' : 'Pendiente'}
                  </p>
                  <p className="text-xs text-[#F4F5FA]">{chk.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Control Deck (Right 5 cols) */}
          <div className="lg:col-span-5 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
              Parámetros del ejercicio
            </h3>

            <div className="space-y-1.5">
              <label htmlFor="lab-role" className="block text-xs text-[#9BA3BE]">
                Rol asignado a la IA
              </label>
              <input
                id="lab-role"
                type="text"
                value={promptRole}
                onChange={(e) => setPromptRole(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="lab-goal" className="block text-xs text-[#9BA3BE]">
                Objetivo claro
              </label>
              <textarea
                id="lab-goal"
                rows={3}
                value={promptGoal}
                onChange={(e) => setPromptGoal(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="lab-audience" className="block text-xs text-[#9BA3BE]">
                ¿Para quién es la respuesta?
              </label>
              <input
                id="lab-audience"
                type="text"
                value={promptAudience}
                onChange={(e) => setPromptAudience(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#9BA3BE]">Formato de salida</p>
              <div className="flex flex-wrap gap-2">
                {(['Tabla semanal', 'Lista accionable', 'Guía paso a paso'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setPromptFormat(fmt)}
                    className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                      promptFormat === fmt
                        ? 'nexus-btn-primary'
                        : 'bg-[#090B14] text-[#C4CAD4] hairline-border'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm text-[#F4F5FA] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={includeGuardrails}
                onChange={(e) => setIncludeGuardrails(e.target.checked)}
                className="w-4 h-4 accent-[#00E5FF]"
              />
              Incluir criterios de claridad y verificación humana
            </label>

            <div className="pt-4 border-t border-[rgba(244,245,250,0.08)]">
              <button
                type="button"
                onClick={() => onSelectCourse('ai-intro-ia-cero')}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#00E5FF] hover:text-[#F4F5FA] cursor-pointer"
              >
                Explorar Introducción a la IA desde Cero (AU-AI-101)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* LAB 02: MOTION & TOKENS STUDIO */}
      {activeLab === 'motion' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Motion Stage */}
          <div className="lg:col-span-7 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                  Laboratorio de interacción y ritmo visual
                </p>
                <h2 className="font-display text-xl font-semibold text-[#F4F5FA] mt-1">
                  Prueba de desaceleración y acento visual
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMotionTrigger((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg nexus-btn-primary cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Alternar estado
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMotionDuration(240);
                    setMotionDistance(28);
                    setMotionCurve('expo');
                    setMotionTrigger(false);
                  }}
                  aria-label="Restablecer parámetros"
                  className="p-2 rounded-lg bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] hairline-border cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="h-64 rounded-lg bg-[#090B14] hairline-border flex items-center justify-center relative overflow-hidden p-6">
              <div
                className="w-64 p-5 rounded-xl bg-[#101426] hairline-border space-y-2"
                style={{
                  transform: motionTrigger
                    ? `translate3d(${motionDistance}px, -${Math.round(motionDistance * 0.45)}px, 0) scale(1.03)`
                    : 'translate3d(0px, 0px, 0) scale(1)',
                  borderColor: motionTrigger ? motionAccent : 'rgba(244,245,250,0.12)',
                  transition: `transform ${motionDuration}ms ${curveCssMap[motionCurve]}, border-color ${motionDuration}ms ${curveCssMap[motionCurve]}`,
                }}
              >
                <p className="font-mono-tabular text-xs" style={{ color: motionAccent }}>
                  {motionDuration} ms · {motionCurve}
                </p>
                <p className="font-display text-base font-semibold text-[#F4F5FA]">
                  Tarjeta interactiva AULEVORA
                </p>
                <p className="text-xs text-[#9BA3BE]">
                  Ejemplo visual de cómo el tiempo y el color comunican respuesta en una interfaz digital.
                </p>
              </div>
            </div>

            <pre className="p-4 rounded-lg bg-[#090B14] hairline-border font-mono-tabular text-xs text-[#9BA3BE] overflow-x-auto">
              {`transition: transform ${motionDuration}ms ${curveCssMap[motionCurve]};\n--aulevora-accent: ${motionAccent};\n--aulevora-shift-x: ${motionDistance}px;`}
            </pre>
          </div>

          {/* Controls */}
          <div className="lg:col-span-5 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
            <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
              Control visual interactivo
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="motion-duration" className="text-[#9BA3BE]">
                  Duración de respuesta
                </label>
                <span className="font-mono-tabular text-[#F4F5FA]">{motionDuration} ms</span>
              </div>
              <input
                id="motion-duration"
                type="range"
                min={100}
                max={650}
                step={20}
                value={motionDuration}
                onChange={(e) => setMotionDuration(Number(e.target.value))}
                className="w-full accent-[#00E5FF]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="motion-distance" className="text-[#9BA3BE]">
                  Desplazamiento espacial
                </label>
                <span className="font-mono-tabular text-[#F4F5FA]">{motionDistance} px</span>
              </div>
              <input
                id="motion-distance"
                type="range"
                min={8}
                max={64}
                step={4}
                value={motionDistance}
                onChange={(e) => setMotionDistance(Number(e.target.value))}
                className="w-full accent-[#00E5FF]"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#9BA3BE]">Curva de desaceleración</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'expo', label: 'Expo Out' },
                    { id: 'standard', label: 'Estándar' },
                    { id: 'crisp', label: 'Precisa' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setMotionCurve(c.id)}
                    className={`px-3 py-1.5 text-xs rounded-md cursor-pointer ${
                      motionCurve === c.id
                        ? 'nexus-btn-primary'
                        : 'bg-[#090B14] text-[#C4CAD4] hairline-border'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#C4CAD4]">Acento cromático AULEVORA</p>
              <div className="flex items-center gap-3">
                {(['#60A5FA', '#3B82F6', '#EF4444'] as const).map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setMotionAccent(hex)}
                    className={`px-3 py-2 text-xs font-mono-tabular rounded-lg hairline-border cursor-pointer ${
                      motionAccent === hex ? 'bg-[#171E38] text-[#F4F5FA]' : 'bg-[#090B14] text-[#C4CAD4]'
                    }`}
                    style={{ borderColor: motionAccent === hex ? hex : undefined }}
                  >
                    {hex}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(244,245,250,0.08)]">
              <button
                type="button"
                onClick={() => onSelectCourse('des-intro-diseno-grafico')}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#00E5FF] hover:text-[#F4F5FA] cursor-pointer"
              >
                Ver programa Fundamentos del Diseño Gráfico (AU-DS-101)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* LAB 03: STARTER LEARNING PATHWAY SIMULATOR */}
      {activeLab === 'pathway' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-lg font-semibold text-[#F4F5FA]">
              Arma tu secuencia inicial AULEVORA
            </h2>

            <div className="space-y-2">
              <label htmlFor="path-school" className="block text-xs text-[#9BA3BE]">
                Escuela de mayor interés
              </label>
              <select
                id="path-school"
                value={targetSchool}
                onChange={(e) => setTargetSchool(e.target.value as SchoolId)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {SCHOOLS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-[#090B14]">
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#9BA3BE]">Enfoque práctico deseado</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    'Fundamentos esenciales',
                    'Aplicación inmediata',
                    'Evaluación y dominio práctico',
                  ] as LearningGoal[]
                ).map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setLearningGoal(goal)}
                    className={`px-3.5 py-2 text-xs rounded-lg cursor-pointer ${
                      learningGoal === goal
                        ? 'nexus-btn-primary'
                        : 'bg-[#090B14] text-[#C4CAD4] hairline-border'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="path-hours" className="text-[#C4CAD4]">
                  Dedicación semanal disponible
                </label>
                <span className="font-mono-tabular text-[#F4F5FA]">
                  {weeklyHours} horas / semana
                </span>
              </div>
              <input
                id="path-hours"
                type="range"
                min={2}
                max={12}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-[#3B82F6]"
              />
            </div>
          </div>

          {/* Suggested Pathway */}
          <div className="lg:col-span-7 bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
              <div>
                <p className="font-mono-tabular text-xs text-[#60A5FA]">
                  Secuencia sugerida · Catálogo Oficial AULEVORA ($250 MXN c/u)
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F4F5FA] mt-1">
                  Ritmo estimado: {recommendedPathway.estimatedWeeks} semana{recommendedPathway.estimatedWeeks === 1 ? '' : 's'}
                </h3>
              </div>
              <p className="font-mono-tabular text-xs text-[#C4CAD4]">
                {recommendedPathway.totalHours} h prácticas · {weeklyHours} h/sem
              </p>
            </div>

            <div className="space-y-4">
              {recommendedPathway.selected.map((course, idx) => (
                <div
                  key={course.id}
                  className="p-5 rounded-xl bg-[#090B14] hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#C4CAD4]">
                      Paso 0{idx + 1} · {course.code} · {course.durationLabel} · $250 MXN
                    </p>
                    <h4 className="font-display text-lg font-semibold text-[#F4F5FA]">
                      {course.title}
                    </h4>
                    <p className="text-xs text-[#C4CAD4]">{course.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course.id)}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg bg-[#101426] hover:bg-[#171E38] text-[#F4F5FA] hairline-border whitespace-nowrap cursor-pointer"
                    >
                      Ver detalle
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartEnrollment(course.id)}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg nexus-btn-primary whitespace-nowrap cursor-pointer"
                    >
                      Comprar ($250 MXN)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
