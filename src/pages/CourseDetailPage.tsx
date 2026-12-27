import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, MessageSquare } from 'lucide-react';
import { getCourseById, getSchoolById } from '../data/academyData';
import { getBridgeByCatalogCourseId, type CollectionCourseCode } from '../data/collectionBridge';
import { SchoolMediaFrame } from '../components/SchoolMediaFrame';
import { NEXUS_EASE } from '../components/MotionPrimitives';

interface CourseDetailPageProps {
  courseId: string;
  onBack: () => void;
  onStartEnrollment: (courseId: string) => void;
  onAskAssistant: (prompt: string) => void;
  onOpenCollectionCourse?: (code: CollectionCourseCode) => void;
}

export function CourseDetailPage({
  courseId,
  onBack,
  onStartEnrollment,
  onAskAssistant,
  onOpenCollectionCourse,
}: CourseDetailPageProps) {
  const course = getCourseById(courseId);
  const [openModule, setOpenModule] = useState<number | null>(0);

  if (!course) {
    return (
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#F4F5FA]">
          Programa no encontrado
        </h1>
        <p className="text-sm text-[#9BA3BE]">
          El identificador solicitado no coincide con un programa del catálogo inicial actual.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer"
        >
          Volver al catálogo
        </button>
      </div>
    );
  }

  const school = getSchoolById(course.schoolId);
  const collectionBridge = getBridgeByCatalogCourseId(course.id);

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[420px] opacity-20 blur-[140px]"
        style={{
          background: `radial-gradient(circle, ${school.accentHex}88 0%, rgba(118,83,214,0.3) 55%, transparent 75%)`,
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-16">
        {/* Breadcrumb Back */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-[#9BA3BE] hover:text-[#00E5FF] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Volver al catálogo inicial
        </button>

        {/* Course Header Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-[rgba(244,245,250,0.09)]">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                <span style={{ color: school.accentHex }}>{course.code}</span>{' '}
                <span aria-hidden="true">·</span> {school.name}{' '}
                <span aria-hidden="true">·</span> {course.category}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.5rem)' }}
              >
                {course.title}
              </h1>
              <p className="text-base text-[#9BA3BE] leading-relaxed max-w-[62ch]">
                {course.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {collectionBridge && onOpenCollectionCourse && (
                <button
                  type="button"
                  onClick={() => onOpenCollectionCourse(collectionBridge.collectionCode)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  Abrir curso completo ({collectionBridge.collectionCode})
                </button>
              )}
              {course.catalogStatus === 'archived' ? (
                <div className="rounded-xl bg-[#101426] border border-amber-400/35 px-4 py-3 text-xs text-amber-200 max-w-xl">
                  Este programa pertenece al archivo histórico y no admite nuevas inscripciones. Si ya cuentas con acceso en tu NEXUS CAMPUS, tus registros y materiales permanecen intactos.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartEnrollment(course.id)}
                  className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium rounded-lg cursor-pointer whitespace-nowrap ${
                    collectionBridge && onOpenCollectionCourse
                      ? 'nexus-btn-secondary'
                      : 'nexus-btn-primary'
                  }`}
                >
                  Solicitar inscripción · {course.priceLabel ?? '$250 MXN'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onAskAssistant(
                    `Explícame en detalle el programa "${course.title}" (${course.code}) y cómo puedo aprovecharlo empezando desde cero.`
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-lg nexus-btn-secondary cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-[#00E5FF]" />
                Consultar a NEXUS AI
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden hairline-border group relative">
            <SchoolMediaFrame
              src={school.imageUrl}
              alt={school.imageAlt}
              accentHex={school.accentHex}
              title={course.title}
              className="h-64 lg:h-full min-h-[300px] w-full"
            />
            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
              <div>
                <p
                  className="font-mono-tabular text-xs font-medium"
                  style={{ color: school.accentHex }}
                >
                  {course.code}
                </p>
                <p className="text-xs text-[#F4F5FA]/85">{school.shortName}</p>
              </div>
              <span className="font-mono-tabular text-xs text-[#F4F5FA]/85">
                {course.totalHours} h · {course.durationLabel}
              </span>
            </div>
          </div>
        </section>

        {/* Key Program Metrics Strip */}
        <section className="nexus-surface rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,245,250,0.08)] overflow-hidden">
          {[
            { label: 'Código académico', value: course.code },
            { label: 'Escuela', value: school.shortName },
            { label: 'Nivel', value: course.level },
            { label: 'Duración', value: course.durationLabel },
            { label: 'Modalidad', value: course.modality },
            { label: 'Precio individual', value: course.priceLabel ?? '$250 MXN' },
          ].map((meta) => (
            <div key={meta.label} className="p-5 space-y-1.5">
              <p className="text-[11px] font-mono-tabular text-[#9BA3BE]">{meta.label}</p>
              <p className="text-sm font-medium text-[#F4F5FA]">{meta.value}</p>
            </div>
          ))}
        </section>

        {/* Main Content: Objectives, Syllabus Modules, Prerequisites & Admissions */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-14">
            {/* Objectives */}
            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                Objetivos de aprendizaje
              </h2>
              <ul className="space-y-3.5">
                {course.objectives.map((obj, i) => (
                  <li
                    key={obj}
                    className="nexus-surface rounded-xl p-4 sm:p-5 flex items-start gap-4 text-sm sm:text-base text-[#9BA3BE] leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs text-[#00E5FF] mt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-[#F4F5FA]/90">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus & Modules */}
            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                Temario y módulos
              </h2>
              <div className="divide-y divide-[rgba(244,245,250,0.09)] border-y border-[rgba(244,245,250,0.09)]">
                {course.modules.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div key={mod.code} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                        aria-expanded={isOpen}
                      >
                        <div className="space-y-1">
                          <p className="font-mono-tabular text-xs text-[#00E5FF]">
                            {mod.code} · {course.level}
                          </p>
                          <h3 className="font-display text-lg font-semibold text-[#F4F5FA] group-hover:text-[#00E5FF] transition-colors">
                            {mod.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#9BA3BE] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: NEXUS_EASE }}
                            className="mt-4 space-y-2.5 pl-2 text-sm text-[#9BA3BE]"
                          >
                            {mod.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2.5">
                                <span className="text-[#7653D6] mt-0.5">·</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Side Column: Prerequisites & Enrollment Info */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#F4F5FA]">
                Requisitos previos
              </h2>
              <ul className="space-y-2.5 text-sm text-[#9BA3BE] leading-relaxed">
                {course.prerequisites.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="text-[#00E5FF]">→</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#F4F5FA]">
                Solicitud de inscripción
              </h2>
              <p className="text-sm text-[#9BA3BE] leading-relaxed">
                Puedes registrar tu interés y solicitud con tu cuenta de Google en Cloud Firestore sin pagos en línea. Recibirás un folio confirmado por el servidor para dar seguimiento a la próxima convocatoria.
              </p>
              <button
                type="button"
                onClick={() => onStartEnrollment(course.id)}
                className="w-full py-3.5 px-4 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer"
              >
                Iniciar solicitud para este programa
              </button>
              <p className="text-xs text-[#9BA3BE]/80 leading-relaxed pt-3 border-t border-[rgba(244,245,250,0.08)]">
                {course.academicNotice}
              </p>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
