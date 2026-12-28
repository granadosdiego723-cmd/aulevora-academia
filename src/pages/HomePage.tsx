import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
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
import type { PageRoute, SchoolId } from '../types/academy';
import { CourseVisualBanner, NEXUS_EASE, RevealBlock } from '../components/MotionPrimitives';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  buildCourseWhatsAppMessage,
  buildDirectCheckoutUrl,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
  savePendingPurchase,
  type PublicStoreConfig,
} from '../config/aulevoraConfig';
import { useAuth } from '../context/AuthContext';
import aulevoraLogo from '../assets/aulevora-logo.jpg';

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
  'Actividades prácticas e interactivas',
  'Evaluaciones digitales con retroalimentación',
  'Seguimiento del progreso individual',
  'Aprendizaje desde computadora, tablet o celular',
];

export function HomePage({
  onNavigate,
  onSelectSchool,
  onSelectCourse,
}: HomePageProps) {
  const { user, rbacSession } = useAuth();
  const [storeConfig, setStoreConfig] = useState<PublicStoreConfig>({
    whatsappNumber: '',
    checkoutLinks: {},
  });

  useEffect(() => {
    void fetchPublicStoreConfig().then(setStoreConfig);
  }, []);

  const mainWaUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, storeConfig.whatsappNumber);

  const scrollToPrograms = () => {
    const el = document.getElementById('programas-academicos');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBuyCourse = (courseId: string, courseCode: string) => {
    if (!user || !rbacSession) {
      savePendingPurchase(courseId);
      onNavigate('acceso');
      return;
    }
    const link = storeConfig.checkoutLinks[courseCode];
    if (link?.paymentUrl) {
      const url = buildDirectCheckoutUrl({
        basePaymentUrl: link.paymentUrl,
        uid: rbacSession.uid,
        email: rbacSession.email,
        courseCode,
      });
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }
    }
    onSelectCourse(courseId);
  };

  return (
    <div className="w-full bg-[#060913] text-[#F5F7FA] overflow-x-clip">
      {/* 1. DARK FUTURISTIC HERO — ELECTRIC BLUE & INTENSE RED DEPTH */}
      <section className="relative bg-[#060913] border-b border-[#243049] nexus-grid-bg overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 right-[-8%] w-[640px] h-[640px] rounded-full opacity-30 blur-[140px] animate-au-drift"
          style={{
            background:
              'radial-gradient(circle, rgba(37,99,235,0.62) 0%, rgba(56,189,248,0.22) 50%, transparent 72%)',
          }}
        />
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
                className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141B2D] border border-[#3B82F6]/45 text-xs font-mono-tabular text-[#60A5FA] font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>AULEVORA — ACADEMIA DIGITAL · 100 % ASÍNCRONA</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: NEXUS_EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFFFFF] leading-[1.06]"
              >
                Aprende.{' '}
                <span className="nexus-text-gradient">Crea.</span>{' '}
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
                    HABLAR POR WHATSAPP
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    HABLAR POR WHATSAPP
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

            {/* Right Official Logo Futuristic Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: NEXUS_EASE }}
              className="lg:col-span-5 relative z-10"
            >
              <div className="nexus-surface rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="rounded-2xl bg-[#060919] p-6 sm:p-8 flex items-center justify-center border border-[#3B82F6]/35 shadow-[0_0_40px_-14px_rgba(37,99,235,0.45)]">
                  <img
                    src={aulevoraLogo}
                    alt="Logotipo oficial de AULEVORA — Academia Digital"
                    className="w-full max-w-[300px] h-auto object-contain"
                  />
                </div>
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
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MODALIDAD EDUCATIVA: 100 % ASÍNCRONA */}
      <section className="bg-[#0E1422] border-b border-[#243049] py-14 sm:py-16">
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
      <section id="programas-academicos" className="bg-[#060913] py-16 sm:py-20">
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
            {COURSES.map((course) => {
              const school = SCHOOLS.find((s) => s.id === course.schoolId);
              const waCourseUrl = buildWhatsAppUrl(
                buildCourseWhatsAppMessage(course.title),
                storeConfig.whatsappNumber
              );
              return (
                <article
                  key={course.id}
                  className="group nexus-surface-interactive rounded-2xl flex flex-col overflow-hidden"
                >
                  <div className="relative">
                    <CourseVisualBanner
                      imageUrl={school?.imageUrl || ''}
                      imageAlt={school?.imageAlt || course.title}
                      accentHex="#3B82F6"
                      courseCode={course.code}
                      schoolShortName={school?.shortName || 'AULEVORA'}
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
                        <span className="px-2 py-0.5 rounded-md bg-[#2563EB]/20 text-[#60A5FA] font-semibold border border-[#3B82F6]/30">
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
                        {course.summary}
                      </p>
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
                        <button
                          type="button"
                          onClick={() => handleBuyCourse(course.id, course.code)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl au-btn-red text-xs font-semibold cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Comprar ahora
                        </button>
                      </div>

                      {waCourseUrl ? (
                        <a
                          href={waCourseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium text-[#60A5FA] hover:text-[#FFFFFF] bg-[#0E1422] border border-[#243049] transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          Consultar por WhatsApp
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('contacto')}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium text-[#60A5FA] hover:text-[#FFFFFF] bg-[#0E1422] border border-[#243049] transition-colors cursor-pointer"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          Consultar por WhatsApp
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA LA COMPRA DIRECTA + GOOGLE */}
      <section className="bg-[#0E1422] border-t border-[#243049] py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: ShoppingBag,
                title: 'Elige tu programa ($250 MXN)',
                desc: 'Consulta los 8 programas oficiales y pulsa "Comprar ahora" o "Hablar por WhatsApp".',
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Continúa con Google y paga seguro',
                desc: 'Inicia sesión con Google sin formularios extra y completa tu pago en el proveedor externo.',
              },
              {
                step: '03',
                icon: Laptop,
                title: 'Accede a Mis Programas en tu Campus',
                desc: 'Al confirmarse el pago, el programa queda habilitado en tu cuenta con progreso guardado.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="nexus-surface rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-bold text-[#F87171]">
                      PASO {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-[#60A5FA]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#FFFFFF]">{item.title}</h3>
                  <p className="text-sm text-[#C4CAD4] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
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
