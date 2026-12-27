import { Suspense, lazy, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Compass, Cpu, Sparkles } from 'lucide-react';
import {
  ADVANCED_PATHWAYS,
  COURSES,
  METHODOLOGY_STAGES,
  MODALITIES,
  SCHOOLS,
  WORKSHOPS,
  getCourseById,
} from '../data/academyData';
import type { PageRoute, SchoolId } from '../types/academy';
import { SchoolMediaFrame } from '../components/SchoolMediaFrame';

const HeroScene3D = lazy(() =>
  import('../components/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);
import {
  CourseVisualBanner,
  EDITORIAL_IMAGES,
  EditorialImageFrame,
  NEXUS_EASE,
  RevealBlock,
} from '../components/MotionPrimitives';
import {
  EditorialSectionDivider,
  KineticHeroTriptych,
  KineticWordReveal,
  MagneticButton,
  ScrollKineticMarquee,
  ScrollOpacityText,
  SpotlightTiltCard,
} from '../components/CinematicPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSchool: (schoolId: SchoolId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenAssistant: (presetPrompt?: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectSchool,
  onSelectCourse,
  onOpenAssistant,
}: HomePageProps) {
  const [forceLite3D, setForceLite3D] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVisualY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);

  const featuredCourses = [
    getCourseById('ai-intro-ia-cero'),
    getCourseById('des-intro-diseno-grafico'),
    getCourseById('biz-emprendimiento-digital'),
  ].filter((c): c is NonNullable<typeof c> => Boolean(c));

  const upcomingWorkshops = WORKSHOPS.slice(0, 3);

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. CINEMATIC ASYMMETRIC 3D HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[rgba(244,245,250,0.09)] nexus-grid-bg"
      >
        {/* Volumetric Atmospheric Lighting Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 right-[-6%] w-[780px] h-[780px] rounded-full opacity-28 blur-[150px]"
          style={{
            background:
              'radial-gradient(circle, rgba(118,83,214,0.72) 0%, rgba(0,229,255,0.28) 46%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-220px] left-[-10%] w-[560px] h-[560px] rounded-full opacity-18 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(200,61,255,0.52) 0%, rgba(118,83,214,0.2) 55%, transparent 75%)',
          }}
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[580px] lg:min-h-[680px]">
            {/* Left Editorial Typography Column */}
            <div className="lg:col-span-6 space-y-8 relative z-10">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: NEXUS_EASE }}
                className="font-mono-tabular text-xs sm:text-sm nexus-neon-cyan tracking-wide"
              >
                NEXUS ACADEMY · Catálogo Inicial NEXUS 01 — STARTER
              </motion.p>

              <KineticHeroTriptych />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.42, ease: NEXUS_EASE }}
                className="text-base sm:text-lg text-[#A8B0CA] leading-relaxed max-w-[50ch]"
              >
                Academia digital multidisciplinaria abierta al público general. Programas iniciales desde cero en inteligencia artificial, producción audiovisual, diseño, desarrollo humano y emprendimiento digital.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.5, ease: NEXUS_EASE }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => onNavigate('coleccion')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium rounded-lg nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Primera Colección (5 cursos)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => onNavigate('catalogo')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium rounded-lg nexus-btn-secondary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explorar catálogo
                  </button>
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onNavigate('academia')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg text-[#9BA3BE] hover:text-[#22F3FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Conocer la academia
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34, ease: NEXUS_EASE }}
                className="pt-7 border-t border-[rgba(244,245,250,0.09)] grid grid-cols-3 gap-4 max-w-lg"
              >
                <div>
                  <p className="font-accent font-semibold text-2xl sm:text-3xl nexus-neon-heading font-mono-tabular">
                    05
                  </p>
                  <p className="text-xs text-[#9BA3BE] mt-1">Escuelas multidisciplinarias</p>
                </div>
                <div>
                  <p className="font-accent font-semibold text-2xl sm:text-3xl nexus-neon-cyan font-mono-tabular">
                    {COURSES.length}
                  </p>
                  <p className="text-xs text-[#9BA3BE] mt-1">Programas NEXUS 01 — STARTER</p>
                </div>
                <div>
                  <p className="font-accent font-semibold text-2xl sm:text-3xl nexus-neon-magenta font-mono-tabular">
                    03
                  </p>
                  <p className="text-xs text-[#9BA3BE] mt-1">Laboratorios en Free Lab</p>
                </div>
              </motion.div>
            </div>

            {/* Right Immersive Minimalist 3D Neon Ribbon (borderless, fused into hero background) */}
            <motion.div style={{ y: heroVisualY }} className="lg:col-span-6 relative">
              <div className="relative h-[320px] sm:h-[380px] lg:h-[460px] w-full">
                <Suspense fallback={null}>
                  <HeroScene3D forceLite={forceLite3D} />
                </Suspense>
              </div>

              <div className="mt-1 flex items-center justify-center gap-5 text-[11px] text-[#9BA3BE]/75 px-2">
                <span>Mueve el cursor para orientar la figura</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setForceLite3D((prev) => !prev)}
                  className="font-mono-tabular text-[11px] text-[#9BA3BE]/80 hover:text-[#22F3FF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {forceLite3D ? 'Activar 3D' : 'Modo ligero'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KINETIC SCROLL TYPOGRAPHIC RIBBON */}
      <ScrollKineticMarquee
        items={[
          'Aprende · Desarrolla · Transforma',
          'NEXUS 01 — STARTER',
          '05 Escuelas Multidisciplinarias',
          '08 Programas Activos · $250 MXN',
          'Aprendizaje Visual e Interactivo',
          'NEXUS Free Lab',
          'NEXUS AI Assistant',
        ]}
      />

      {/* 2. NOSOTROS + MISIÓN, VISIÓN Y PROPÓSITO (Editorial Unboxed Asymmetric Feature) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 sm:py-28">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              01 · Identidad institucional
            </p>
            <KineticWordReveal
              as="h2"
              text="Formación digital accesible para unir tecnología, creatividad y desarrollo humano."
              highlightWords={['tecnología', 'creatividad', 'humano']}
              className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F4F5FA] leading-[1.12]"
            />
            <ScrollOpacityText
              text="NEXUS ACADEMY abre sus puertas a personas con o sin experiencia previa. Nuestras cinco escuelas organizan el aprendizaje desde fundamentos claros y prácticos (NEXUS 01 — STARTER) hasta futuras rutas de profundización en NEXUS ADVANCED PATHWAYS."
              className="text-sm sm:text-base text-[#A8B0CA] leading-relaxed"
            />
            <button
              type="button"
              onClick={() => onNavigate('academia')}
              className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#22F3FF] hover:text-[#F4F5FA] transition-colors pt-2 cursor-pointer group"
            >
              Leer manifiesto y metodología completa
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-7 pt-2">
            {[
              {
                index: 'Misión',
                num: '01',
                accent: '#22F3FF',
                title: 'Aprendizaje práctico desde cero',
                body: 'Acercar herramientas digitales, creatividad, inteligencia artificial y habilidades humanas mediante ejercicios guiados sin barreras técnicas innecesarias.',
              },
              {
                index: 'Visión',
                num: '02',
                accent: '#A855F7',
                title: 'Comunidad multidisciplinaria abierta',
                body: 'Consolidar una red internacional de estudiantes, creadores y emprendedores capaces de transformar conocimiento en proyectos reales.',
              },
              {
                index: 'Propósito',
                num: '03',
                accent: '#FF5CA8',
                title: 'Tecnología con sentido humano',
                body: 'Cultivar autonomía, claridad comunicativa y criterio ético para que cualquier persona aproveche la innovación en su vida cotidiana y profesional.',
              },
            ].map((pillar) => (
              <div
                key={pillar.index}
                className="nexus-editorial-rail pt-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono-tabular">
                    <span className="font-semibold tracking-wide" style={{ color: pillar.accent }}>
                      {pillar.index}
                    </span>
                    <span className="text-[#9BA3BE]/55">{pillar.num}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F5FA] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#9BA3BE] leading-relaxed">{pillar.body}</p>
                </div>
                <div
                  aria-hidden="true"
                  className="h-[2px] w-10 rounded-full opacity-70"
                  style={{ backgroundColor: pillar.accent }}
                />
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      <EditorialSectionDivider />

      {/* 3. CINCO ESCUELAS — ASYMMETRIC MAGAZINE GALLERY WITH 3D SPOTLIGHT CARDS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 sm:py-28">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              02 · Cinco escuelas multidisciplinarias
            </p>
            <KineticWordReveal
              as="h2"
              text="Cinco áreas conectadas para empezar sin conocimientos previos"
              highlightWords={['Cinco', 'conectadas']}
              className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F4F5FA] leading-[1.12]"
            />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('escuelas')}
            className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#F4F5FA] hover:text-[#00E5FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explorar las cinco escuelas
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SCHOOLS.map((school, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                ? 'lg:col-span-5'
                : idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-12';

            const courseCount = COURSES.filter((c) => c.schoolId === school.id).length;

            return (
              <RevealBlock key={school.id} delay={idx * 0.05} className={spanClass}>
                <SpotlightTiltCard
                  onClick={() => onSelectSchool(school.id)}
                  accentHex={school.accentHex}
                  className={`h-full group nexus-surface-interactive rounded-2xl overflow-hidden cursor-pointer flex flex-col ${
                    idx === 4 ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <SchoolMediaFrame
                    src={school.imageUrl}
                    alt={school.imageAlt}
                    accentHex={school.accentHex}
                    title={school.name}
                    className={
                      idx === 4
                        ? 'h-64 lg:h-full lg:col-span-6'
                        : 'h-60 sm:h-72 w-full'
                    }
                  />

                  <div
                    className={`relative z-10 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                      idx === 4 ? 'lg:col-span-6' : 'flex-1'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4 text-xs text-[#9BA3BE]">
                        <span
                          className="font-mono-tabular font-medium"
                          style={{ color: school.accentHex }}
                        >
                          Escuela {school.index}
                        </span>
                        <span className="font-mono-tabular">
                          {courseCount} programas Starter
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5FA] group-hover:text-[#22F3FF] transition-colors">
                        {school.name}
                      </h3>
                      <p className="text-sm text-[#9BA3BE] leading-relaxed">
                        {school.tagline}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[rgba(244,245,250,0.08)] text-xs text-[#F4F5FA]">
                      <span className="truncate pr-4 text-[#9BA3BE]">
                        {school.competencies[0]}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-accent font-medium whitespace-nowrap shrink-0 group-hover:text-[#22F3FF] transition-colors">
                        Ver escuela
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </SpotlightTiltCard>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      <EditorialSectionDivider />

      {/* 4. METODOLOGÍA & MODALIDADES */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 sm:py-28">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              03 · Metodología NEXUS
            </p>
            <KineticWordReveal
              as="h2"
              text="De los primeros pasos a resultados aplicables"
              highlightWords={['resultados', 'aplicables']}
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5FA] leading-[1.12]"
            />
            <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed">
              Cada programa inicial avanza en cuatro etapas prácticas y claras. Selecciona una fase para ver su propósito y entregable.
            </p>

            {/* Interactive SVG Architecture Flow */}
            <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-5">
              <svg
                viewBox="0 0 420 96"
                className="w-full h-auto"
                aria-label="Diagrama de 4 fases de la metodología NEXUS"
              >
                <defs>
                  <linearGradient id="stageFlowLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7653D6" />
                    <stop offset="100%" stopColor="#00E5FF" />
                  </linearGradient>
                </defs>
                <line
                  x1="36"
                  y1="48"
                  x2="384"
                  y2="48"
                  stroke="rgba(244,245,250,0.14)"
                  strokeWidth="1.5"
                />
                <line
                  x1="36"
                  y1="48"
                  x2={36 + activeStageIndex * 116}
                  y2="48"
                  stroke="url(#stageFlowLine)"
                  strokeWidth="2.5"
                  style={{ transition: 'all 260ms cubic-bezier(0.16,1,0.3,1)' }}
                />
                {METHODOLOGY_STAGES.map((stage, i) => {
                  const cx = 36 + i * 116;
                  const active = i === activeStageIndex;
                  const passed = i <= activeStageIndex;
                  return (
                    <g
                      key={stage.step}
                      className="cursor-pointer"
                      onClick={() => setActiveStageIndex(i)}
                    >
                      {active && (
                        <circle
                          cx={cx}
                          cy={48}
                          r={26}
                          fill="rgba(0,229,255,0.12)"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={48}
                        r={active ? 19 : 13}
                        fill={active ? '#7653D6' : passed ? '#151B32' : '#090B14'}
                        stroke={active ? '#00E5FF' : passed ? '#7653D6' : 'rgba(244,245,250,0.28)'}
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <text
                        x={cx}
                        y={52}
                        textAnchor="middle"
                        fill="#F4F5FA"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {stage.step}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="space-y-2.5 pt-2">
                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                  Fase {METHODOLOGY_STAGES[activeStageIndex].step}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F4F5FA]">
                  {METHODOLOGY_STAGES[activeStageIndex].title}
                </h3>
                <p className="text-sm text-[#9BA3BE] leading-relaxed">
                  {METHODOLOGY_STAGES[activeStageIndex].summary}
                </p>
                <p className="text-xs text-[#F4F5FA]/88 pt-2 border-t border-[rgba(244,245,250,0.08)]">
                  Entregable clave: {METHODOLOGY_STAGES[activeStageIndex].deliverable}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                04 · Modalidades de estudio
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA] mt-2">
                Cuatro formatos diseñados para ritmos reales
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {MODALITIES.map((mod, idx) => (
                <div
                  key={mod.id}
                  className="nexus-surface-interactive rounded-xl p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono-tabular">
                    <span className="text-[#00E5FF]">{mod.cadence}</span>
                    <span className="text-[#9BA3BE]/55">0{idx + 1}</span>
                  </div>
                  <p className="font-display text-lg font-semibold text-[#F4F5FA]">
                    {mod.name}
                  </p>
                  <p className="text-sm text-[#9BA3BE] leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>
      </section>

      <EditorialSectionDivider />

      {/* 5. PROGRAMAS INICIALES DESTACADOS & NEXUS WORKSHOPS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 sm:py-28">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              05 · Catálogo inicial · Nivel NEXUS 01 — STARTER
            </p>
            <KineticWordReveal
              as="h2"
              text="Puertas de entrada recomendadas"
              highlightWords={['recomendadas']}
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5FA]"
            />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalogo')}
            className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#00E5FF] hover:text-[#F4F5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
          >
            Ver los {COURSES.length} programas y filtros
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course, idx) => {
            const school = SCHOOLS.find((s) => s.id === course.schoolId);
            return (
              <RevealBlock key={course.id} delay={idx * 0.06}>
                <SpotlightTiltCard
                  onClick={() => onSelectCourse(course.id)}
                  accentHex={school?.accentHex ?? '#00E5FF'}
                  className="h-full group nexus-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative z-10">
                    <CourseVisualBanner
                      imageUrl={school?.imageUrl ?? ''}
                      imageAlt={school?.imageAlt ?? course.title}
                      accentHex={school?.accentHex ?? '#00E5FF'}
                      courseCode={course.code}
                      schoolShortName={school?.shortName ?? ''}
                      level={course.level}
                      title={course.title}
                      className="h-44"
                    />
                    <div className="p-6 space-y-3">
                      <p className="text-xs text-[#9BA3BE]">
                        {course.modality} <span aria-hidden="true">·</span> {course.durationLabel}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#F4F5FA] group-hover:text-[#22F3FF] transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-sm text-[#9BA3BE] leading-relaxed">{course.summary}</p>
                    </div>
                  </div>
                  <div className="relative z-10 px-6 py-4 border-t border-[rgba(244,245,250,0.08)] flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#22F3FF]">{course.publicationStatus}</span>
                    <span className="font-mono-tabular text-[#9BA3BE]">
                      {course.totalHours} h prácticas
                    </span>
                  </div>
                </SpotlightTiltCard>
              </RevealBlock>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9BA3BE]">
          <p>
            ¿Buscas conocer hacia dónde evoluciona la academia? Consulta nuestras {ADVANCED_PATHWAYS.length} rutas futuras en <strong className="text-[#F4F5FA] font-medium">NEXUS ADVANCED PATHWAYS</strong> (no disponibles para inscripción).
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalogo')}
            className="text-[#00E5FF] hover:text-[#F4F5FA] whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Ver hoja de ruta en Catálogo →
          </button>
        </div>

        {/* NEXUS WORKSHOPS Independent Editorial Strip */}
        <RevealBlock className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono-tabular text-xs text-[#C83DFF]">
              06 · NEXUS WORKSHOPS
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
              Talleres prácticos y sesiones abiertas
            </h3>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              Espacios breves e independientes para explorar habilidades concretas sin experiencia previa. Puedes dejar tu pre-registro de interés vinculado a tu cuenta Google.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('talleres')}
              className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#00E5FF] hover:text-[#F4F5FA] transition-colors pt-1 cursor-pointer group"
            >
              Ir a NEXUS WORKSHOPS
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingWorkshops.map((ws) => (
              <div
                key={ws.id}
                className="nexus-editorial-rail pt-5 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-mono-tabular nexus-neon-magenta">
                    {ws.format} · {ws.durationLabel}
                  </p>
                  <h4 className="font-display text-base font-semibold text-[#F4F5FA] leading-snug">
                    {ws.title}
                  </h4>
                  <p className="text-xs text-[#9BA3BE]">{ws.scheduleLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('talleres')}
                  className="text-left text-xs font-accent font-medium text-[#22F3FF] hover:text-[#F4F5FA] transition-colors cursor-pointer"
                >
                  {ws.publicationStatus} →
                </button>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      <EditorialSectionDivider />

      {/* 6. FREE LAB + NEXUS AI ASSISTANT DUAL EDITORIAL FEATURE */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-24">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SpotlightTiltCard className="lg:col-span-6 group nexus-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between">
            <EditorialImageFrame
              src={EDITORIAL_IMAGES.freeLabStudio}
              alt="Estudio creativo interactivo de NEXUS Free Lab"
              title="NEXUS Free Lab"
              accentHex="#00E5FF"
              className="h-48 sm:h-56 w-full"
            />
            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#00E5FF]">
                  <Cpu className="w-5 h-5" />
                  <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                    NEXUS Free Lab · Acceso abierto
                  </p>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                  Experimenta nuestra metodología antes de elegir programa
                </h2>
                <p className="text-sm text-[#9BA3BE] leading-relaxed">
                  Prueba tres laboratorios interactivos gratuitos: constructor de prompts claros, explorador visual y de ritmo digital, y simulador de ruta formativa Starter.
                </p>
              </div>
              <div>
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => onNavigate('freelab')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg nexus-btn-secondary cursor-pointer"
                  >
                    Entrar a NEXUS Free Lab
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
              </div>
            </div>
          </SpotlightTiltCard>

          <SpotlightTiltCard className="lg:col-span-6 group nexus-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between">
            <EditorialImageFrame
              src={EDITORIAL_IMAGES.campusAtrium}
              alt="Arquitectura digital de NEXUS ACADEMY"
              title="NEXUS AI Assistant"
              accentHex="#C83DFF"
              className="h-48 sm:h-56 w-full"
            />
            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#C83DFF]">
                  <Sparkles className="w-5 h-5" />
                  <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                    NEXUS AI Assistant · Orientación inteligente
                  </p>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                  ¿Dudas sobre con qué programa empezar desde cero?
                </h2>
                <p className="text-sm text-[#9BA3BE] leading-relaxed">
                  Conversa con nuestro asistente académico para comparar nuestras 5 escuelas, explorar los 8 programas activos ($250 MXN por programa) y encontrar tu mejor punto de partida desde cero.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAssistant(
                        'Quiero empezar desde cero: recomiéndame un programa inicial y explícame las 5 escuelas.'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer"
                  >
                    Conversar con NEXUS AI
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onNavigate('inscripciones')}
                  className="inline-flex items-center gap-2 font-accent text-sm font-medium text-[#22F3FF] hover:text-[#F4F5FA] transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Ir a Inscripciones
                </button>
              </div>
            </div>
          </SpotlightTiltCard>
        </RevealBlock>
      </section>
    </div>
  );
}
