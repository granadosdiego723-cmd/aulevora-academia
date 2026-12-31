import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  Laptop,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  COURSES,
  SCHOOLS,
} from '../data/academyData';
import { getProgramProfile } from '../data/programProfiles';
import type { Course, PageRoute, SchoolId } from '../types/academy';
import { CoursePreviewModal } from '../components/CoursePreviewModal';
import {
  AnimatedDividerLine,
  CourseVisualBanner,
  MaskedEditorialHeading,
  NEXUS_EASE,
  RevealBlock,
  ScrollParallaxLayer,
} from '../components/MotionPrimitives';
import { STAGGER_CONTAINER_VARIANTS, STAGGER_ITEM_VARIANTS } from '../lib/motionSystem';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  buildCourseWhatsAppMessage,
  buildDirectCheckoutUrl,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
  OFFICIAL_WHATSAPP_DISPLAY,
  resolveEffectiveCheckoutLink,
  savePendingPurchase,
  type PublicStoreConfig,
} from '../config/aulevoraConfig';
import { useAuth } from '../context/AuthContext';
import { AulevoraHeroMark } from '../components/AulevoraLogo';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSchool: (schoolId: SchoolId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenAssistant: (presetPrompt?: string) => void;
}

const ASYNC_FEATURES = [
  'Sin clases en vivo',
  'Sin horarios fijos',
  'Sin sesiones obligatorias en tiempo real',
  'Acceso a los materiales disponibles en cualquier momento',
  'Actividades prácticas e interactivas opcionales',
  'Evaluación final automática con retroalimentación inmediata',
  'Constancia institucional de finalización en PDF con folio verificable',
  'Aprendizaje 100 % autogestivo desde computadora, tablet o celular',
];

const HOME_FAQS = [
  {
    q: '¿Cómo funciona la modalidad 100 % autogestiva en línea?',
    a: 'Estudias completamente a tu propio ritmo desde computadora, tablet o celular. No hay horarios fijos, clases en vivo, entregas obligatorias ni espera por revisión de un profesor: avanzas por tus módulos, realizas tu evaluación final y obtienes tu constancia institucional automáticamente.',
  },
  {
    q: '¿Cuánto cuesta cada programa y qué incluye?',
    a: `Cada uno de los ${COURSES.length} programas oficiales de AULEVORA tiene un precio individual de $250 MXN. Incluye acceso a todos los módulos del programa, lecciones estructuradas, materiales visuales, prácticas interactivas, evaluación final con intentos ilimitados gratuitos y constancia institucional de finalización descargable en PDF.`,
  },
  {
    q: '¿Qué métodos de pago se aceptan?',
    a: 'Puedes pagar mediante enlace de pago externo con tarjeta o transferencia bancaria en pesos mexicanos (MXN), o coordinar tu compra directamente por WhatsApp al +52 220 469 8077.',
  },
  {
    q: '¿Cómo y cuándo recibo acceso a mi programa?',
    a: 'El acceso a tu programa se habilita exclusivamente después de confirmar tu pago real, vinculado a tu cuenta de Google. Una vez habilitado, aparece automáticamente en el apartado "Mis programas" de tu Campus.',
  },
  {
    q: '¿Por qué inicio sesión con Google y sin contraseña propia?',
    a: 'Utilizamos Firebase Authentication con Google para que no tengas que crear ni recordar contraseñas adicionales ni llenar formularios de registro. Tu progreso queda guardado de forma segura en tu cuenta.',
  },
  {
    q: '¿Puedo usar mi Campus desde distintos dispositivos?',
    a: 'Sí. Al iniciar sesión con la misma cuenta de Google desde tu celular, tablet o computadora, recuperas tus programas autorizados, lecciones completadas y porcentaje de avance automáticamente.',
  },
];

export function HomePage({
  onNavigate,
  onSelectSchool,
  onSelectCourse,
}: HomePageProps) {
  const { user, rbacSession } = useAuth();
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroLineY = useTransform(heroScrollProgress, [0, 1], [0, 56]);
  const heroMarkY = useTransform(heroScrollProgress, [0, 1], [0, 42]);
  const scrollHintOpacity = useTransform(heroScrollProgress, [0, 0.25], [1, 0]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedSchoolFilter, setSelectedSchoolFilter] = useState<SchoolId | 'all'>('all');
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [storeConfig, setStoreConfig] = useState<PublicStoreConfig>({
    whatsappNumber: '',
    checkoutLinks: {},
    generalPaymentLink: null,
  });

  useEffect(() => {
    void fetchPublicStoreConfig().then(setStoreConfig);
  }, []);

  const mainWaUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, storeConfig.whatsappNumber);

  const scrollToPrograms = () => {
    const el = document.getElementById('programas-academicos');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredHomeCourses =
    selectedSchoolFilter === 'all'
      ? COURSES
      : COURSES.filter((c) => c.schoolId === selectedSchoolFilter);

  const handleBuyCourse = (courseId: string) => {
    if (!user || !rbacSession) {
      savePendingPurchase(courseId);
      onNavigate('acceso');
      return;
    }
    onSelectCourse(courseId);
  };

  return (
    <div className="w-full bg-transparent text-[#F5F7FA] overflow-x-clip">
      {/* 1. PREMIUM DARK EDITORIAL HERO — ARCHITECTURAL DEPTH (ZERO BLOB ORBS / ZERO GRIDS) */}
      <section
        ref={heroRef}
        className="relative bg-transparent border-b border-[#1E2942] overflow-hidden"
      >
        {/* Sculpted architectural framing lines reacting to scroll */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: heroLineY }}
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          <div className="max-w-[1320px] mx-auto h-full relative">
            <div className="absolute top-0 bottom-0 left-[58.33%] w-px bg-gradient-to-b from-transparent via-[#3B82F6]/20 to-transparent" />
            <div className="absolute top-12 right-8 w-24 h-px bg-gradient-to-r from-[#EF4444]/60 to-transparent" />
          </div>
        </motion.div>

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: NEXUS_EASE }}
                className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1322] border border-[#3B82F6]/55 text-xs font-mono-tabular text-[#93C5FD] font-semibold au-hero-badge-neon"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>AULEVORA — ACADEMIA DIGITAL · 100 % ASÍNCRONA</span>
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] au-hero-neon flex flex-wrap gap-x-3 gap-y-1">
                <span className="overflow-hidden inline-block">
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.62, delay: 0.06, ease: NEXUS_EASE }}
                  >
                    Aprende.
                  </motion.span>
                </span>
                <span className="overflow-hidden inline-block">
                  <motion.span
                    className="inline-block au-hero-neon-gradient"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.66, delay: 0.18, ease: NEXUS_EASE }}
                  >
                    Crea.
                  </motion.span>
                </span>
                <span className="overflow-hidden inline-block">
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: NEXUS_EASE }}
                  >
                    Transforma.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.28, ease: NEXUS_EASE }}
                className="text-base sm:text-lg text-[#C4CAD4] leading-relaxed max-w-[56ch]"
              >
                Aprende a tu propio ritmo. Accede a los materiales digitales disponibles desde
                cualquier lugar y organiza tus tiempos de aprendizaje sin depender de horarios
                establecidos.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.36, ease: NEXUS_EASE }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={scrollToPrograms}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl au-btn-red text-sm sm:text-base font-semibold cursor-pointer"
                >
                  Explorar programas ($250 MXN)
                  <ArrowRight className="w-4 h-4" />
                </button>
                {mainWaUrl ? (
                  <a
                    href={mainWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    CONTACTAR POR WHATSAPP
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    CONTACTAR POR WHATSAPP
                  </button>
                )}
              </motion.div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#243049] max-w-xl">
                <div>
                  <p className="font-display text-2xl font-bold text-[#FFFFFF]">{COURSES.length}</p>
                  <p className="text-xs text-[#AEB8C6]">Programas AU oficiales</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F87171]">$250 MXN</p>
                  <p className="text-xs text-[#AEB8C6]">Precio único por curso</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#60A5FA]">100 %</p>
                  <p className="text-xs text-[#AEB8C6]">Modalidad asíncrona</p>
                </div>
              </div>
            </div>

            {/* Right Official Architectural Hero Mark with subtle depth */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: NEXUS_EASE }}
              style={prefersReduced ? undefined : { y: heroMarkY }}
              className="lg:col-span-5 relative z-10 space-y-4"
            >
              <AulevoraHeroMark />
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#0E1422] border border-[#243049] p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[#60A5FA] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>100 % Asíncrona</span>
                  </div>
                  <p className="text-[#C4CAD4]">Sin horarios ni clases en vivo.</p>
                </div>
                <div className="rounded-xl bg-[#0E1422] border border-[#243049] p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[#F87171] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Acceso Google</span>
                  </div>
                  <p className="text-[#C4CAD4]">Progreso guardado en tu cuenta.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {!prefersReduced && (
            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="hidden sm:flex justify-center pt-10"
            >
              <button
                type="button"
                onClick={scrollToPrograms}
                className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-widest text-[#9BA3BE] hover:text-[#60A5FA] transition-colors cursor-pointer"
              >
                <span>Desliza para explorar</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                >
                  <ChevronDown className="w-4 h-4 text-[#60A5FA]" />
                </motion.span>
              </button>
            </motion.div>
          )}
        </div>
      </section>
      <AnimatedDividerLine />

      {/* 1.5 INTERACTIVE EDITORIAL TICKER STRIP (9 OFFICIAL PROGRAMS) */}
      <div className="relative bg-[#070B16] border-b border-[#1E2942] overflow-hidden py-3">
        <motion.div
          className="flex items-center gap-8 whitespace-nowrap w-max"
          animate={prefersReduced ? undefined : { x: ['0%', '-50%'] }}
          transition={
            prefersReduced
              ? undefined
              : { duration: 38, repeat: Infinity, ease: 'linear' }
          }
        >
          {[...COURSES, ...COURSES].map((c, i) => (
            <button
              key={`${c.id}-${i}`}
              type="button"
              onClick={() => onSelectCourse(c.id)}
              className="group inline-flex items-center gap-2.5 text-xs font-mono-tabular text-[#9BA3BE] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] group-hover:bg-[#EF4444] transition-colors" />
              <span className="text-[#60A5FA] font-semibold">{c.code}</span>
              <span className="text-[#D1D8E8]">{c.title}</span>
              <span className="text-[#F87171]/90">$250</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* 2. MODALIDAD EDUCATIVA: EDITORIAL ASYMMETRIC RAIL COMPOSITION (NOT REPEATED BOX CARDS) */}
      <section className="bg-[#080C17]/85 border-b border-[#1E2942] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <RevealBlock direction="left" className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E1526] border border-[#3B82F6]/40 font-mono-tabular text-[11px] font-semibold uppercase text-[#60A5FA]">
                Modalidad 100 % Asíncrona
              </span>
              <MaskedEditorialHeading className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight">
                Estudia a tu ritmo, desde cualquier lugar
              </MaskedEditorialHeading>
              <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
                Aprende a tu propio ritmo. Accede a los materiales digitales disponibles desde
                cualquier lugar y organiza tus tiempos de aprendizaje sin depender de horarios
                establecidos.
              </p>
            </RevealBlock>

            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial={prefersReduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1"
            >
              {ASYNC_FEATURES.map((item, idx) => (
                <motion.div
                  key={item}
                  variants={STAGGER_ITEM_VARIANTS}
                  className="py-4 border-t border-[#1E2942] hover:border-[#3B82F6]/60 transition-colors flex items-start gap-3 group"
                >
                  <span className="font-mono-tabular text-[11px] text-[#60A5FA]/75 mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-xs sm:text-sm text-[#F5F7FA] leading-snug">{item}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CATÁLOGO ÚNICO: PROGRAMAS ACADÉMICOS (PROGRAMAS AU-*) */}
      <section id="programas-academicos" className="bg-transparent py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1E2942] pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                Oferta Oficial · {COURSES.length} Programas
              </p>
              <MaskedEditorialHeading className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
                PROGRAMAS ACADÉMICOS
              </MaskedEditorialHeading>
              <p className="text-sm sm:text-base text-[#C4CAD4]">
                Descubre nuevas habilidades, desarrolla tus ideas y transforma tus conocimientos con
                los programas digitales de AULEVORA.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalogo')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold cursor-pointer self-start md:self-auto"
            >
              Buscar y filtrar
              <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
            </button>
          </div>

          {/* Interactive Area Filter Pills (smooth layoutId indicator) */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSchoolFilter('all')}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                selectedSchoolFilter === 'all'
                  ? 'text-[#FFFFFF]'
                  : 'text-[#9BA3BE] hover:text-[#FFFFFF] bg-[#0D1322] border border-[#1E2942]'
              }`}
            >
              {selectedSchoolFilter === 'all' && (
                <motion.span
                  layoutId="home-school-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#2563EB] -z-10"
                />
              )}
              Todos ({COURSES.length})
            </button>
            {SCHOOLS.filter((s) => COURSES.some((c) => c.schoolId === s.id)).map((s) => {
              const count = COURSES.filter((c) => c.schoolId === s.id).length;
              const active = selectedSchoolFilter === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSchoolFilter(s.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#9BA3BE] hover:text-[#FFFFFF] bg-[#0D1322] border border-[#1E2942]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-school-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#2563EB] -z-10"
                    />
                  )}
                  {s.shortName} ({count})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredHomeCourses.map((course, idx) => {
              const school = SCHOOLS.find((s) => s.id === course.schoolId);
              const profile = getProgramProfile(course.code);
              const accentHex = profile?.accentVariant === 'red' ? '#EF4444' : '#3B82F6';
              const waCourseUrl = buildWhatsAppUrl(
                buildCourseWhatsAppMessage(course.title),
                storeConfig.whatsappNumber
              );
              const resolvedLink = resolveEffectiveCheckoutLink(storeConfig, course.code);
              const directCheckoutUrl =
                user && rbacSession && resolvedLink?.paymentUrl
                  ? buildDirectCheckoutUrl({
                      basePaymentUrl: resolvedLink.paymentUrl,
                      uid: rbacSession.uid,
                      email: rbacSession.email,
                      courseCode: course.code,
                      supportsDynamicMetadata: resolvedLink.supportsDynamicMetadata,
                    })
                  : '';
              return (
                <motion.article
                  key={course.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.42, delay: (idx % 4) * 0.06, ease: NEXUS_EASE }}
                  className="group nexus-surface-interactive rounded-2xl h-full min-w-0 flex flex-col overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="h-1 w-full"
                    style={{
                      background:
                        profile?.accentVariant === 'red'
                          ? 'linear-gradient(90deg, #EF4444 0%, #3B82F6 100%)'
                          : 'linear-gradient(90deg, #3B82F6 0%, #EF4444 100%)',
                    }}
                  />
                  <div className="relative">
                    <CourseVisualBanner
                      imageUrl={school?.imageUrl || ''}
                      imageAlt={school?.imageAlt || course.title}
                      accentHex={accentHex}
                      courseCode={course.code}
                      schoolShortName={profile?.disciplineTag || school?.shortName || 'AULEVORA'}
                      level="100 % Asíncrona"
                      title={course.title}
                      className="h-36"
                    />
                  </div>

                  <div className="p-5 flex-1 min-w-0 flex flex-col gap-4">
                    <div className="flex justify-end">
                      <span className="inline-flex items-center justify-center min-h-[32px] px-2.5 py-1 rounded-full bg-[#DC2626] text-[#FFFFFF] font-mono-tabular text-xs font-bold shadow-md">
                        $250 MXN
                      </span>
                    </div>
                    <div className="space-y-2.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tabular">
                        <span
                          className={`px-2 py-0.5 rounded-md font-semibold border ${
                            profile?.accentVariant === 'red'
                              ? 'bg-[#DC2626]/20 text-[#F87171] border-[#EF4444]/35'
                              : 'bg-[#2563EB]/20 text-[#60A5FA] border-[#3B82F6]/35'
                          }`}
                        >
                          {course.code}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#0E1422] text-[#C4CAD4] border border-[#243049]">
                          100 % Asíncrona
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#00E5FF]/10 text-[#67E8F9] border border-[#00E5FF]/25">
                          <Wrench className="w-2.5 h-2.5" />
                          Lab interactivo
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#7653D6]/15 text-[#D8B4FE] border border-[#7653D6]/25">
                          <Sparkles className="w-2.5 h-2.5" />
                          Eval. automática
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-[#FFFFFF] leading-snug group-hover:text-[#60A5FA] transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-[#C4CAD4] leading-relaxed line-clamp-3">
                        {profile?.heroFocus || course.summary}
                      </p>

                      {profile?.deliverableLabel && (
                        <p className="text-[11px] text-[#AEB8C6] bg-[#0E1422] border border-[#243049] rounded-lg px-2.5 py-1.5">
                          <strong className="text-[#F5F7FA]">Enfoque práctico:</strong> {profile.deliverableLabel}
                        </p>
                      )}
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#243049] mt-auto">
                      <div className="flex items-center justify-between text-[11px] text-[#AEB8C6]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#60A5FA]" />
                          {course.modules.length} módulos
                        </span>
                        <span className="text-[#34D399] font-medium">Disponible</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPreviewCourse(course)}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/35 text-xs font-semibold transition-all duration-200 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver vista previa
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course.id)}
                          className="min-h-[44px] inline-flex items-center justify-center px-3 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer"
                        >
                          Ver programa
                        </button>
                        {directCheckoutUrl ? (
                          <a
                            href={directCheckoutUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl au-btn-red text-xs font-semibold"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Comprar ahora
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleBuyCourse(course.id)}
                            className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl au-btn-red text-xs font-semibold cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Comprar ahora
                          </button>
                        )}
                      </div>

                        <a
                          href={waCourseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium text-[#60A5FA] hover:text-[#FFFFFF] bg-[#0E1422] border border-[#243049] transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          Contactar por WhatsApp
                        </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA (6 PASOS CLAROS) */}
      <AnimatedDividerLine />
      <section className="bg-[#0C1220]/75 py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          <ScrollParallaxLayer offset={8}>
            <div className="max-w-2xl space-y-2">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                Proceso claro de principio a fin
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                ¿Cómo funciona AULEVORA?
              </h2>
              <p className="text-sm text-[#C4CAD4]">
                Los accesos a cada programa se habilitan después de confirmar tu pago real, vinculados
                directamente a tu cuenta de Google.
              </p>
            </div>
          </ScrollParallaxLayer>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { step: '01', title: 'Explorar programas', desc: `Revisa los ${COURSES.length} programas oficiales ($250 MXN c/u) y sus temarios.` },
              { step: '02', title: 'Elegir un curso', desc: 'Selecciona el programa que mejor se adapte a tus metas actuales.' },
              { step: '03', title: 'Iniciar sesión con Google', desc: 'Accede en un clic sin crear contraseñas ni formularios locales.' },
              { step: '04', title: 'Realizar el pago', desc: 'Paga con tarjeta o transferencia vía proveedor externo o WhatsApp.' },
              { step: '05', title: 'Recibir acceso', desc: 'Tras confirmar el pago, tu programa se habilita en tu cuenta.' },
              {
                step: '06',
                title: 'Completar y obtener constancia',
                desc: 'Avanza a tu ritmo 100 % autogestivo, aprueba el cuestionario final y descarga tu constancia PDF.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: NEXUS_EASE }}
                className="nexus-surface rounded-2xl p-5 space-y-2"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#F87171]">
                  PASO {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-[#FFFFFF]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* 5. PREGUNTAS FRECUENTES (FAQ INTERACTIVO) */}
          <div className="pt-8 border-t border-[#243049] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#F87171]">
                Preguntas frecuentes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                Resuelve tus dudas antes de empezar
              </h2>
              <p className="text-sm text-[#C4CAD4] leading-relaxed">
                ¿Prefieres atención directa? Escríbenos por WhatsApp oficial al{' '}
                <strong className="text-[#FFFFFF]">{OFFICIAL_WHATSAPP_DISPLAY}</strong>.
              </p>
              <a
                href={mainWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                CONTACTAR POR WHATSAPP
              </a>
            </div>

            <div className="lg:col-span-8 space-y-2.5">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl bg-[#141B2D] border border-[#243049] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#1A233A] transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-[#FFFFFF]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: NEXUS_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-xs sm:text-sm text-[#C4CAD4] leading-relaxed border-t border-[#243049] pt-3">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#141B2D] border border-[#243049] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs text-[#AEB8C6] leading-relaxed max-w-3xl">
              {ACADEMIC_TRANSPARENCY_NOTICE}
            </p>
            <div className="flex flex-wrap gap-2 shrink-0">
              {SCHOOLS.filter((s) => COURSES.some((c) => c.schoolId === s.id)).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSchool(s.id)}
                  className="px-3 py-1.5 rounded-lg bg-[#0E1422] hover:bg-[#1A2540] border border-[#243049] text-xs font-medium text-[#C4CAD4] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {s.shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CoursePreviewModal
        course={previewCourse}
        onClose={() => setPreviewCourse(null)}
        onEnroll={handleBuyCourse}
        onViewFullDetail={onSelectCourse}
      />
    </div>
  );
}
