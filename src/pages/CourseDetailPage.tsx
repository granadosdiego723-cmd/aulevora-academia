import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Eye, FileDown, GraduationCap, ShoppingBag, Wrench } from 'lucide-react';
import { getCourseById, getSchoolById } from '../data/academyData';
import { getBridgeByCatalogCourseId, type CollectionCourseCode } from '../data/collectionBridge';
import { getProgramProfile, openToolsGuidePdf } from '../data/programProfiles';
import { SchoolMediaFrame } from '../components/SchoolMediaFrame';
import { MaskedEditorialHeading, NEXUS_EASE } from '../components/MotionPrimitives';
import { DisciplineVisualArtwork } from '../components/DisciplineVisualArtwork';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildCourseWhatsAppMessage, buildWhatsAppUrl } from '../config/aulevoraConfig';
import { useAuth } from '../context/AuthContext';
import { getCourseInstructorProfile } from '../services/lmsFirebase';
import { ensureCourseInstructorsSyncedOnce } from '../services/rbacService';
import type { CourseInstructorProfileRecord } from '../types/academy';

const CoursePreviewModal = lazy(() =>
  import('../components/CoursePreviewModal').then((m) => ({ default: m.CoursePreviewModal }))
);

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
  const { rbacSession } = useAuth();
  const course = getCourseById(courseId);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [instructorProfile, setInstructorProfile] =
    useState<CourseInstructorProfileRecord | null>(null);

  useEffect(() => {
    if (!course?.id) {
      setInstructorProfile(null);
      return;
    }
    let cancelled = false;
    const loadProfile = async () => {
      if (rbacSession?.role === 'SUPER_ADMIN') {
        await ensureCourseInstructorsSyncedOnce();
      }
      const profile = await getCourseInstructorProfile(course.id).catch(() => null);
      if (!cancelled) setInstructorProfile(profile);
    };
    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [course?.id, rbacSession?.role]);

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
  const profile = getProgramProfile(course.code);

  return (
    <div className="relative overflow-x-clip">
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-16">
        {/* Breadcrumb Back */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#9BA3BE] hover:text-[#00E5FF] transition-colors cursor-pointer group"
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
              <MaskedEditorialHeading
                as="h1"
                className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
              >
                <span style={{ fontSize: 'clamp(2.15rem, 4vw, 3.5rem)' }}>{course.title}</span>
              </MaskedEditorialHeading>
              <p className="text-base text-[#9BA3BE] leading-relaxed max-w-[62ch]">
                {course.description}
              </p>

              {/* Maestro del curso */}
              <div className="inline-flex flex-wrap items-center gap-3 rounded-xl bg-[#0D1224]/90 hairline-border px-4 py-3 max-w-full">
                <div className="w-9 h-9 rounded-lg bg-[#16203E] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-[#00E5FF]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#00E5FF]">
                    {instructorProfile?.instructorName?.includes(' · ')
                      ? 'Maestros del curso'
                      : 'Maestro del curso'}
                  </p>
                  <p className="text-sm font-semibold text-[#F4F5FA]">
                    {instructorProfile?.instructorName || 'Equipo Docente Aulevora'}
                  </p>
                  {instructorProfile?.instructorTitle && (
                    <p className="text-xs text-[#9BA3BE]">{instructorProfile.instructorTitle}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {course.catalogStatus === 'archived' ? (
                <div className="rounded-xl bg-[#141B2D] border border-amber-400/40 px-4 py-3 text-xs text-amber-200 max-w-xl">
                  Este programa pertenece al archivo histórico y no admite nuevas compras. Si ya cuentas con acceso en tu Campus de AULEVORA, tus registros y materiales permanecen intactos.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartEnrollment(course.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-3 text-sm font-semibold rounded-xl au-btn-red cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Comprar ahora · {course.priceLabel ?? '$250 MXN'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}

              <a
                href={buildWhatsAppUrl(buildCourseWhatsAppMessage(course.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold rounded-xl nexus-btn-primary sm:whitespace-nowrap max-w-full"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>CONTACTAR POR WHATSAPP</span>
              </a>

              {collectionBridge && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold rounded-xl bg-[#0D1A34] hover:bg-[#14264C] text-[#38BDF8] hover:text-[#FFFFFF] border border-[#38BDF8]/40 transition-colors cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>Muestra gratis (Lección 1.1 + Flashcards)</span>
                </button>
              )}

              {collectionBridge && onOpenCollectionCourse && (
                <button
                  type="button"
                  onClick={() => onOpenCollectionCourse(collectionBridge.collectionCode)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold rounded-xl nexus-btn-secondary cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <BookOpen className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>Entrar al curso ({collectionBridge.officialCode})</span>
                </button>
              )}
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
            <DisciplineVisualArtwork
              courseCode={course.code}
              accentHex={school.accentHex}
              variant="header"
              className="absolute inset-0 w-full h-full opacity-65"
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
                {course.durationLabel}
              </span>
            </div>
          </div>
        </section>

        {/* Key Program Metrics Strip */}
        <section className="nexus-surface rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,245,250,0.08)] overflow-hidden">
          {[
            { label: 'Código oficial', value: course.code },
            { label: 'Área académica', value: profile?.disciplineTag || school.shortName },
            { label: 'Módulos reales', value: `${course.modules.length} módulos` },
            { label: 'Duración estimada', value: `${course.totalHours} horas` },
            { label: 'Modalidad', value: '100 % Asíncrona' },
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
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                  Temario y módulos
                </h2>
                {collectionBridge && (
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#38BDF8] hover:text-[#FFFFFF] bg-[#0C172E] border border-[#38BDF8]/35 hover:border-[#38BDF8]/60 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Probar Lección 1.1 + Flashcards
                  </button>
                )}
              </div>
              <div className="divide-y divide-[rgba(244,245,250,0.09)] border-y border-[rgba(244,245,250,0.09)]">
                {course.modules.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div key={mod.code} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? null : idx)}
                        className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer group"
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

            {/* Verified Current Tools (2026) & Printable PDF Tools Guide */}
            {profile && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-[#60A5FA]" />
                    <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                      Herramientas del programa
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => openToolsGuidePdf(profile, course.title)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    Descargar PDF de herramientas
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#C4CAD4] bg-[#0E1422] border border-[#243049] rounded-xl p-4 leading-relaxed">
                  <strong className="text-[#60A5FA]">Principio transferible:</strong>{' '}
                  {profile.transferablePrinciple}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {profile.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="nexus-surface rounded-xl p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                          {tool.name}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-mono-tabular font-semibold ${
                            tool.tier === 'Gratuita'
                              ? 'bg-emerald-500/20 text-[#34D399]'
                              : tool.tier === 'Gratuita con límites'
                              ? 'bg-[#2563EB]/20 text-[#60A5FA]'
                              : 'bg-[#DC2626]/20 text-[#F87171]'
                          }`}
                        >
                          {tool.tier}
                        </span>
                      </div>
                      <p className="text-xs text-[#C4CAD4] leading-relaxed">{tool.role}</p>
                      {tool.alternative && (
                        <p className="text-[11px] text-[#AEB8C6]">
                          Alternativa gratuita: <strong className="text-[#FFFFFF]">{tool.alternative}</strong>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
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
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#FFFFFF]">
                  Adquirir programa
                </h2>
                <span className="font-mono-tabular text-sm font-bold text-[#60A5FA]">
                  $250 MXN
                </span>
              </div>
              <p className="text-sm text-[#C4CAD4] leading-relaxed">
                Modalidad 100 % a tu ritmo, con clases en vivo opcionales sin horarios obligatorios. Inicia sesión con Google para pagar mediante enlace oficial y activar tu acceso en AULEVORA CAMPUS.
              </p>
              <button
                type="button"
                onClick={() => onStartEnrollment(course.id)}
                className="w-full py-3.5 px-4 text-sm font-semibold rounded-lg nexus-btn-primary cursor-pointer"
              >
                Comprar programa ($250 MXN)
              </button>
              <p className="text-xs text-[#AEB8C6] leading-relaxed pt-3 border-t border-[rgba(244,245,250,0.08)]">
                {course.academicNotice}
              </p>
            </div>
          </aside>
        </section>
      </div>
      {previewOpen && (
        <Suspense fallback={null}>
          <CoursePreviewModal
            course={course}
            onClose={() => setPreviewOpen(false)}
            onEnroll={onStartEnrollment}
            onViewFullDetail={() => setPreviewOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
