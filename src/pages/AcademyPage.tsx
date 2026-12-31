import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  COURSES,
  INSTITUTIONAL_FAQ,
  METHODOLOGY_STAGES,
} from '../data/academyData';
import type { PageRoute } from '../types/academy';
import {
  EDITORIAL_IMAGES,
  EditorialImageFrame,
  NEXUS_EASE,
  RevealBlock,
} from '../components/MotionPrimitives';

interface AcademyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AcademyPage({ onNavigate }: AcademyPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedStage, setSelectedStage] = useState(0);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-24">
      {/* Header / Nosotros with Architectural Atrium Hero */}
      <section className="space-y-12 pb-16 border-b border-[rgba(244,245,250,0.09)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-tabular text-xs text-[#00E5FF]">
              Nosotros · AULEVORA — Academia Digital
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              Una institución digital construida en la intersección de la ciencia, el diseño y el desarrollo humano.
            </h1>
          </div>
          <div className="lg:col-span-5 space-y-5 lg:pt-10">
            <p className="text-base text-[#9BA3BE] leading-relaxed">
              AULEVORA — Academia Digital surgió con una premisa directa: los desafíos contemporáneos no caben dentro de una sola disciplina. Quien construye tecnología necesita sensibilidad estética y ética; quien diseña o lidera necesita comprender los sistemas técnicos que sostienen su trabajo.
            </p>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              Por eso organizamos nuestra propuesta en cinco áreas complementarias, {COURSES.length} programas oficiales 100 % asíncronos ($250 MXN cada uno) y una metodología iterativa orientada a proyectos verificables.
            </p>
          </div>
        </div>

        <div className="group rounded-2xl overflow-hidden hairline-border relative">
          <EditorialImageFrame
            src={EDITORIAL_IMAGES.campusAtrium}
            alt="Arquitectura digital contemporánea de AULEVORA — Academia Digital"
            title="AULEVORA — Academia Digital · Aprende. Crea. Transforma."
            accentHex="#7653D6"
            priority
            className="h-64 sm:h-80 lg:h-[400px] w-full"
          />
          <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <p className="font-accent text-lg sm:text-xl font-medium text-[#F4F5FA]">
              Aprende. Crea. Transforma.
            </p>
            <p className="font-mono-tabular text-xs text-[#00E5FF]">
              AULEVORA — Academia Digital · Arquitectura Multidisciplinaria
            </p>
          </div>
        </div>
      </section>

      {/* Misión, Visión y Propósito */}
      <RevealBlock>
        <section className="space-y-10 pb-16 border-b border-[rgba(244,245,250,0.09)]">
          <div className="space-y-2">
            <p className="font-mono-tabular text-xs text-[#00E5FF]">
              Dirección institucional
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
              Misión, Visión y Propósito
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: '01 · Misión',
                accent: '#60A5FA',
                headline: 'Elevar la capacidad técnica y creativa mediante práctica real',
                text: 'Diseñar programas y laboratorios digitales que sustituyan el consumo pasivo de contenidos por comprensión profunda, experimentación guiada y entregas con estándar profesional.',
              },
              {
                label: '02 · Visión',
                accent: '#3B82F6',
                headline: 'Referente digital de formación multidisciplinaria 100 % asíncrona',
                text: 'Impulsar una comunidad de aprendices, creadores y emprendedores que dominen herramientas digitales actuales a su propio ritmo, sin barreras de horarios.',
              },
              {
                label: '03 · Propósito',
                accent: '#F87171',
                headline: 'Aprende. Crea. Transforma.',
                text: 'Demostrar que la innovación tecnológica alcanza su máximo valor cuando amplifica la claridad, la autonomía y el potencial creativo de las personas.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="nexus-surface-interactive rounded-2xl p-7 sm:p-8 space-y-4"
              >
                <p className="font-mono-tabular text-xs" style={{ color: item.accent }}>
                  {item.label}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F4F5FA] leading-snug">
                  {item.headline}
                </h3>
                <p className="text-sm text-[#C4CAD4] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </RevealBlock>

      {/* Modalidad única 100 % Asíncrona */}
      <RevealBlock>
        <section className="space-y-10 pb-16 border-b border-[rgba(244,245,250,0.09)]">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-tabular text-xs text-[#60A5FA]">Modalidad Oficial</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
              100 % Asíncrona: sin clases en vivo ni horarios fijos
            </h2>
          </div>

          <div className="nexus-surface-interactive rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular">
                <span className="px-2.5 py-1 rounded-md bg-[#2563EB]/20 text-[#60A5FA] border border-[#3B82F6]/40">
                  MODALIDAD ÚNICA AULEVORA
                </span>
                <span className="text-[#F87171] font-semibold">$250 MXN por programa</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF]">
                Estudia a tu ritmo con los {COURSES.length} programas oficiales
              </h3>
              <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
                Todos los programas de AULEVORA — Academia Digital operan exclusivamente en modalidad 100 % asíncrona. No existen sesiones obligatorias en vivo: accedes al temario modular, ejercicios guiados, prácticas opcionales y evaluación final calificada en servidor cuando mejor se adapte a tu agenda.
              </p>
            </div>
            <div className="lg:col-span-5 space-y-3 bg-[#0E1422] rounded-xl p-5 border border-[#243049] text-sm text-[#E5E7EB]">
              <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase">
                Incluye en cada programa ($250 MXN)
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#C4CAD4]">
                <li>· 5 a 6 módulos prácticos estructurados paso a paso</li>
                <li>· Cuestionarios interactivos calificados en servidor</li>
                <li>· Evaluación final automática y constancia institucional en PDF</li>
                <li>· Progreso sincronizado con tu cuenta de Google en AULEVORA CAMPUS</li>
                <li>· Atención directa por WhatsApp oficial (+52 220 469 8077)</li>
              </ul>
            </div>
          </div>
        </section>
      </RevealBlock>

      {/* Metodología Interactiva */}
      <RevealBlock>
        <section className="space-y-10 pb-16 border-b border-[rgba(244,245,250,0.09)]">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-tabular text-xs text-[#F87171]">Metodología</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
              El ciclo de aprendizaje AULEVORA en cuatro fases
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {METHODOLOGY_STAGES.map((stage, index) => {
                const active = index === selectedStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setSelectedStage(index)}
                    className={`text-left p-5 rounded-xl transition-all cursor-pointer ${
                      active
                        ? 'nexus-surface border-[#3B82F6]/60'
                        : 'bg-[#0D1122] hairline-border hover:border-[rgba(244,245,250,0.22)]'
                    }`}
                  >
                    <p className="font-mono-tabular text-xs text-[#60A5FA]">
                      Fase {stage.step}
                    </p>
                    <p className="font-display text-lg font-semibold text-[#F4F5FA] mt-1">
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 nexus-surface rounded-2xl p-8 sm:p-10 space-y-6">
              <p className="font-mono-tabular text-xs text-[#F87171]">
                Detalle metodológico · Fase {METHODOLOGY_STAGES[selectedStage].step}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                {METHODOLOGY_STAGES[selectedStage].title}
              </h3>
              <p className="text-base text-[#9BA3BE] leading-relaxed">
                {METHODOLOGY_STAGES[selectedStage].summary}
              </p>
              <div className="pt-5 border-t border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono-tabular text-[#9BA3BE]">Evidencia esperada</p>
                  <p className="text-sm font-medium text-[#F4F5FA] mt-1">
                    {METHODOLOGY_STAGES[selectedStage].deliverable}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('freelab')}
                  className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#00E5FF] hover:text-[#F4F5FA] transition-colors cursor-pointer whitespace-nowrap group"
                >
                  Probar en Free Lab
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </RevealBlock>

      {/* FAQ + CTA */}
      <RevealBlock>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-tabular text-xs text-[#9BA3BE]">
              Transparencia y claridad
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
              Preguntas frecuentes
            </h2>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              Información transparente sobre nuestros {COURSES.length} programas oficiales 100 % asíncronos ($250 MXN cada uno), el acceso al Campus con Google y el contacto oficial por WhatsApp (+52 220 469 8077).
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="px-5 py-2.5 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer"
              >
                Ver catálogo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="px-5 py-2.5 text-sm font-medium rounded-lg nexus-btn-secondary cursor-pointer"
              >
                Escribir a contacto
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[rgba(244,245,250,0.09)] border-y border-[rgba(244,245,250,0.09)]">
            {INSTITUTIONAL_FAQ.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#F4F5FA] group-hover:text-[#00E5FF] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9BA3BE] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: NEXUS_EASE }}
                        className="mt-3 text-sm text-[#9BA3BE] leading-relaxed pr-6"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </RevealBlock>
    </div>
  );
}
