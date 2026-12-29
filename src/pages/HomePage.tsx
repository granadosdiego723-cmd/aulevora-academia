import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Laptop,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  COURSES,
  SCHOOLS,
} from '../data/academyData';
import { getProgramProfile } from '../data/programProfiles';
import type { PageRoute, SchoolId } from '../types/academy';
import {
  AnimatedDividerLine,
  CourseVisualBanner,
  NEXUS_EASE,
  RevealBlock,
  ScrollParallaxLayer,
} from '../components/MotionPrimitives';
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
    a: 'Cada uno de los 8 programas oficiales de AULEVORA tiene un precio individual de $250 MXN. Incluye acceso a todos los módulos del programa, lecciones estructuradas, materiales visuales, prácticas interactivas, evaluación final con intentos ilimitados gratuitos y constancia institucional de finalización descargable en PDF.',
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
  const heroHaloY = useTransform(heroScrollProgress, [0, 1], [0, 65]);
  const heroMarkY = useTransform(heroScrollProgress, [0, 1], [0, 28]);
  const scrollHintOpacity = useTransform(heroScrollProgress, [0, 0.25], [1, 0]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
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
      {/* 1. DARK FUTURISTIC HERO — ATMOSPHERIC DEPTH WITHOUT GRID */}
      <section
        ref={heroRef}
        className="relative bg-transparent border-b border-[#243049]/80 overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: heroHaloY }}
          className="pointer-events-none absolute -top-36 right-[-8%] w-[640px] h-[640px] rounded-full opacity-30 blur-[140px] animate-au-drift hidden md:block"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.62) 0%, rgba(56,189,248,0.22) 50%, transparent 72%)',
            }}
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-180px] left-[-8%] w-[520px] h-[520px] rounded-full opacity-22 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(220,38,38,0.52) 0%, rgba(37,99,235,0.18) 58%, transparent 75%)',
          }}
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: NEXUS_EASE }}
                className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141B2D] border border-[#3B82F6]/55 text-xs font-mono-tabular text-[#93C5FD] font-semibold au-hero-badge-neon"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>AULEVORA — ACADEMIA DIGITAL · 100 % ASÍNCRONA</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: NEXUS_EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] au-hero-neon"
              >
                Aprende.{' '}
                <span className="au-hero-neon-gradient">Crea.</span>{' '}
                Transforma.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: NEXUS_EASE }}
                className="text-base sm:text-lg text-[#C4CAD4] leading-relaxed max-w-[56ch]"
              >
                Aprende a tu propio ritmo. Accede a los materiales digitales disponibles desde
                cualquier lugar y organiza tus tiempos de aprendizaje sin depender de horarios
                establecidos.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: NEXUS_EASE }}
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
                  <p className="font-display text-2xl font-bold text-[#FFFFFF]">8</p>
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

      {/* 2. MODALIDAD EDUCATIVA: 100 % ASÍNCRONA */}
      <section className="bg-[#0C1220]/75 border-b border-[#243049]/80 py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141B2D] border border-[#3B82F6]/40 font-mono-tabular text-[11px] font-semibold uppercase text-[#60A5FA]">
                Modalidad 100 % Asíncrona
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                Estudia a tu ritmo, desde cualquier lugar
              </h2>
              <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
                Aprende a tu propio ritmo. Accede a los materiales digitales disponibles desde
                cualquier lugar y organiza tus tiempos de aprendizaje sin depender de horarios
                establecidos.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ASYNC_FEATURES.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-[#141B2D] border border-[#243049] p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#F5F7FA] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. CATÁLOGO ÚNICO: PROGRAMAS ACADÉMICOS (8 PROGRAMAS AU-*) */}
      <section id="programas-academicos" className="bg-transparent py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#243049] pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                Oferta Oficial · 8 Programas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
                PROGRAMAS ACADÉMICOS
              </h2>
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

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {COURSES.map((course, idx) => {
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
                  className="group nexus-surface-interactive rounded-2xl flex flex-col overflow-hidden"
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
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#DC2626] text-[#FFFFFF] font-mono-tabular text-xs font-bold shadow-md">
                      $250 MXN
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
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

                    <div className="space-y-3 pt-3 border-t border-[#243049]">
                      <div className="flex items-center justify-between text-[11px] text-[#AEB8C6]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#60A5FA]" />
                          {course.modules.length} módulos
                        </span>
                        <span className="text-[#34D399] font-medium">Disponible</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course.id)}
                          className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer"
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
              { step: '01', title: 'Explorar programas', desc: 'Revisa los 8 programas oficiales ($250 MXN c/u) y sus temarios.' },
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
              {SCHOOLS.map((s) => (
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
    </div>
  );
}
