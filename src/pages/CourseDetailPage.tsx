import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileDown,
  GraduationCap,
  Layers,
  ShoppingBag,
  Users,
  Wrench,
} from 'lucide-react';
import { getCourseById, getSchoolById } from '../data/academyData';
import { getBridgeByCatalogCourseId, type CollectionCourseCode } from '../data/collectionBridge';
import { getProgramProfile, openToolsGuidePdf } from '../data/programProfiles';
import { SchoolMediaFrame } from '../components/SchoolMediaFrame';
import { MaskedEditorialHeading } from '../components/MotionPrimitives';
import { DisciplineVisualArtwork } from '../components/DisciplineVisualArtwork';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { CohortCountdown } from '../components/CohortCountdown';
import { CohortWeekSchedule } from '../components/CohortWeekSchedule';
import { CohortAdminSimulatorBar } from '../components/CohortAdminSimulatorBar';
import { useCohortClock } from '../hooks/useCohortClock';
import { formatCdmxShortDate } from '../config/cohortConfig';
import { buildCourseWhatsAppMessage, buildWhatsAppUrl } from '../config/aulevoraConfig';
import { useAuth } from '../context/AuthContext';
import { listStudentAuthorizedCourses } from '../services/firebase';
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

const HOW_IT_WORKS_CARDS = [
  {
    step: '01',
    title: '3 sábados enfocados',
    description: 'Sin cursos eternos que se quedan a medias. Completas el programa en 3 sábados consecutivos.',
    Icon: Calendar,
  },
  {
    step: '02',
    title: 'Clases guiadas en vivo',
    description: 'Avanzas acompañado cada sábado en sesiones estructuradas para aplicar lo aprendido.',
    Icon: Users,
  },
  {
    step: '03',
    title: '2 módulos por sábado',
    description: 'Teoría concreta + práctica directa en cada sesión hasta completar los 6 módulos.',
    Icon: Layers,
  },
  {
    step: '04',
    title: 'Fecha de inicio al pagar',
    description:
      'Al confirmar tu pago conoces tu fecha de inicio dentro del curso y tus materiales se desbloquean al arrancar.',
    Icon: BookOpen,
  },
];

export function CourseDetailPage({
  courseId,
  onBack,
  onStartEnrollment,
  onOpenCollectionCourse,
}: CourseDetailPageProps) {
  const { user, rbacSession } = useAuth();
  const course = getCourseById(courseId);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [instructorProfile, setInstructorProfile] =
    useState<CourseInstructorProfileRecord | null>(null);
  const [isUserEnrolled, setIsUserEnrolled] = useState(false);
  const [openPublicModuleCode, setOpenPublicModuleCode] = useState<string | null>(null);

  const cohortClock = useCohortClock(course?.code ?? null);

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

  useEffect(() => {
    if (!course?.id || !user) {
      setIsUserEnrolled(false);
      return;
    }
    if (rbacSession?.role === 'SUPER_ADMIN') {
      setIsUserEnrolled(true);
      return;
    }
    let cancelled = false;
    void listStudentAuthorizedCourses(user.uid)
      .then((records) => {
        if (cancelled) return;
        const active = records.some(
          (r) => r.courseId === course.id && r.status === 'active'
        );
        setIsUserEnrolled(active);
      })
      .catch(() => {
        if (!cancelled) setIsUserEnrolled(false);
      });
    return () => {
      cancelled = true;
    };
  }, [course?.id, user, rbacSession?.role]);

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
  const startShortDate = formatCdmxShortDate(cohortClock.cohort.startDate);
  const daysRemainingLabel =
    cohortClock.countdownToStart.days > 0
      ? `Inicia en ${cohortClock.countdownToStart.days} ${
          cohortClock.countdownToStart.days === 1 ? 'día' : 'días'
        }`
      : cohortClock.countdownToStart.hours > 0
      ? `Inicia en ${cohortClock.countdownToStart.hours} h`
      : 'Inicia muy pronto';

  return (
    <div className="relative overflow-x-clip">
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* Admin-only Time Simulation Bar */}
        {cohortClock.canSimulate && (
          <CohortAdminSimulatorBar
            canSimulate={cohortClock.canSimulate}
            simMode={cohortClock.simMode}
            onChangeSimMode={cohortClock.setSimMode}
            effectiveUnlockMode={cohortClock.cohort.unlockMode}
            unlockOverride={cohortClock.unlockOverride}
            onChangeUnlockOverride={cohortClock.setUnlockOverride}
          />
        )}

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
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              {/* Modality Label */}
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#3B82F6]/45 pb-2 text-xs font-mono-tabular font-semibold text-[#93C5FD]">
                <span className="text-[#F87171]">Modalidad Guiada</span>
                <span aria-hidden="true" className="text-[#4B5578]">
                  ·
                </span>
                <span className="text-[#FFFFFF]">3 Sábados en Vivo</span>
                <span aria-hidden="true" className="text-[#4B5578]">
                  ·
                </span>
                <span>2 módulos por sábado + respaldo en plataforma</span>
              </div>

              <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                <span style={{ color: school.accentHex }}>{course.code}</span>{' '}
                <span aria-hidden="true">·</span> {school.name}
                {isUserEnrolled && (
                  <>
                    {' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="text-emerald-300">{cohortClock.cohort.cohortLabel}</span>
                  </>
                )}
              </p>

              <MaskedEditorialHeading
                as="h1"
                className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
              >
                <span style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}>{course.title}</span>
              </MaskedEditorialHeading>

              <p className="text-base text-[#CBD2E8] leading-relaxed max-w-[62ch]">
                {course.description}
              </p>

              {/* Show confirmed start date & countdown ONLY after enrollment/payment */}
              {isUserEnrolled && (
                <CohortCountdown
                  cohort={cohortClock.cohort}
                  countdown={cohortClock.countdownToStart}
                  hasStarted={cohortClock.hasStarted}
                  activeTodayClass={cohortClock.activeTodayClass}
                  nextUpcomingClass={cohortClock.nextUpcomingClass}
                  variant="hero"
                />
              )}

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

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {course.catalogStatus === 'archived' ? (
                <div className="rounded-xl bg-[#141B2D] border border-amber-400/40 px-4 py-3 text-xs text-amber-200 max-w-xl">
                  Este programa pertenece al archivo histórico y no admite nuevas compras. Si ya cuentas con acceso en tu Campus de AULEVORA, tus registros y materiales permanecen intactos.
                </div>
              ) : isUserEnrolled && collectionBridge && onOpenCollectionCourse ? (
                <button
                  type="button"
                  onClick={() => onOpenCollectionCourse(collectionBridge.collectionCode)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 text-sm font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-[#FFFFFF] transition-colors cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {cohortClock.hasStarted
                      ? 'Ya estás inscrito · Entrar a tu aula'
                      : `Ya estás inscrito · ${daysRemainingLabel}`}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartEnrollment(course.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 text-sm font-semibold rounded-xl au-btn-red cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>{`Inscribirme ahora · ${course.priceLabel ?? '$250 MXN'}`}</span>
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

              {collectionBridge && onOpenCollectionCourse && !isUserEnrolled && (
                <button
                  type="button"
                  onClick={() => onOpenCollectionCourse(collectionBridge.collectionCode)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold rounded-xl nexus-btn-secondary cursor-pointer sm:whitespace-nowrap max-w-full"
                >
                  <BookOpen className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>Ir al aula ({collectionBridge.officialCode})</span>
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
                3 sábados · 6 módulos
              </span>
            </div>
          </div>
        </section>

        {/* Key Program Metrics Strip */}
        <section className="nexus-surface rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,245,250,0.08)] overflow-hidden">
          {[
            { label: 'Código oficial', value: course.code },
            { label: 'Duración guiada', value: '3 sábados en vivo' },
            { label: 'Ritmo por sábado', value: '2 módulos / sesión' },
            { label: 'Contenido total', value: `${course.modules.length} módulos (${course.totalHours} h)` },
            {
              label: 'Fecha de inicio',
              value: isUserEnrolled ? `${startShortDate} (CDMX)` : 'Al confirmar tu pago',
            },
            { label: 'Precio individual', value: course.priceLabel ?? '$250 MXN' },
          ].map((meta) => (
            <div key={meta.label} className="p-5 space-y-1.5">
              <p className="text-[11px] font-mono-tabular text-[#9BA3BE]">{meta.label}</p>
              <p className="text-sm font-medium text-[#F4F5FA]">{meta.value}</p>
            </div>
          ))}
        </section>

        {/* Section: "¿Cómo funciona este programa?" (4 Clear Cards) */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
              Modalidad guiada · 3 sábados
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5FA]">
              ¿Cómo funciona este programa?
            </h2>
            <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
              Avanzas acompañado durante 3 sábados (2 módulos por sábado) con respaldo permanente en plataforma para que termines de principio a fin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HOW_IT_WORKS_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <div
                  key={card.step}
                  className="nexus-surface rounded-2xl p-5 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#0D162C] border border-[#3B82F6]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#60A5FA]" />
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#F87171]">
                        {card.step}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#FFFFFF]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Main Content: 3-Day Weekly Schedule, Objectives, Tools & Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-14">
            {/* Syllabus: show dated 3-Saturday schedule ONLY to enrolled students; public visitors see clean module syllabus */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#60A5FA]">
                    {isUserEnrolled
                      ? 'Tus 3 sábados de clase · 6 módulos'
                      : 'Plan de estudios · 6 módulos en 3 sábados'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA]">
                    {isUserEnrolled ? 'Calendario de tus 3 sábados' : 'Temario del programa'}
                  </h2>
                </div>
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

              {isUserEnrolled ? (
                <CohortWeekSchedule
                  modules={course.modules}
                  dayBlocks={cohortClock.dayBlocks}
                  cohort={cohortClock.cohort}
                  courseLevel={course.level}
                />
              ) : (
                <div className="space-y-3">
                  {course.modules.map((mod, idx) => {
                    const saturdayNum = idx < 2 ? 1 : idx < 4 ? 2 : 3;
                    const isOpen = (openPublicModuleCode ?? course.modules[0]?.code) === mod.code;
                    return (
                      <div
                        key={mod.code}
                        className="rounded-2xl border border-[#243049] bg-[#0E1422]/85 px-5 py-4"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenPublicModuleCode(isOpen ? '' : mod.code)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <div className="space-y-1 min-w-0">
                            <p className="font-mono-tabular text-[11px] text-[#9BA3BE] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="text-[#60A5FA] font-semibold">
                                Módulo {idx + 1}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#93C5FD]">Sábado {saturdayNum}</span>
                              <span aria-hidden="true">·</span>
                              <span>{mod.code}</span>
                            </p>
                            <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F5FA] group-hover:text-[#60A5FA] transition-colors">
                              {mod.title}
                            </h3>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[#9BA3BE] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#60A5FA]' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="mt-3.5 space-y-2 pl-2 text-sm text-[#C4CAD4] border-t border-[rgba(244,245,250,0.07)] pt-3">
                            {mod.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2.5">
                                <span className="text-[#60A5FA] mt-0.5">·</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                  <p className="text-xs text-[#9BA3BE] leading-relaxed pt-1">
                    Al confirmar tu pago, verás tu fecha exacta de inicio y el calendario de tus 3 sábados directamente dentro del curso.
                  </p>
                </div>
              )}
            </div>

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

            {/* Verified Current Tools & Printable PDF Tools Guide */}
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

          {/* Side Column: Prerequisites & Cohort Enrollment Info */}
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
                  {isUserEnrolled ? 'Tu lugar está confirmado' : 'Inscribirme al programa'}
                </h2>
                <span className="font-mono-tabular text-sm font-bold text-[#60A5FA]">
                  $250 MXN
                </span>
              </div>
              <p className="text-sm text-[#C4CAD4] leading-relaxed">
                {isUserEnrolled
                  ? `${cohortClock.cohort.cohortLabel} · ${cohortClock.cohort.scheduleLabel}. Ya tienes acceso al Módulo 0 de preparación y a tu aula.`
                  : 'Clases guiadas durante 3 sábados (2 módulos por sábado) con respaldo completo en plataforma. Al confirmar tu pago se te indica tu fecha de inicio y accedes de inmediato al Módulo 0 dentro del curso.'}
              </p>
              {isUserEnrolled && collectionBridge && onOpenCollectionCourse ? (
                <button
                  type="button"
                  onClick={() => onOpenCollectionCourse(collectionBridge.collectionCode)}
                  className="w-full min-h-[44px] py-3.5 px-4 text-sm font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {cohortClock.hasStarted
                    ? 'Entrar al aula de mi curso'
                    : `Ya estás inscrito · ${daysRemainingLabel}`}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartEnrollment(course.id)}
                  className="w-full min-h-[44px] py-3.5 px-4 text-sm font-semibold rounded-lg au-btn-red cursor-pointer"
                >
                  Inscribirme ahora ($250 MXN)
                </button>
              )}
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
