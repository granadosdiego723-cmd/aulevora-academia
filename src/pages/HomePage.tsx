import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Laptop,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  COURSES,
  SCHOOLS,
} from '../data/academyData';
import type { PageRoute, SchoolId } from '../types/academy';
import { AulevoraLogo } from '../components/AulevoraLogo';
import { CourseVisualBanner, RevealBlock } from '../components/MotionPrimitives';
import aulevoraLogo from '../assets/aulevora-logo.jpg';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSchool: (schoolId: SchoolId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenAssistant: (presetPrompt?: string) => void;
}

const ASYNC_HIGHLIGHTS = [
  'Sin horarios fijos',
  'Sin clases en vivo',
  'Sin sesiones obligatorias en tiempo real',
  'Acceso a los materiales digitales disponibles',
  'Actividades que se realizan al propio ritmo',
  'Evaluaciones digitales con retroalimentación',
  'Seguimiento del progreso individual guardado en la nube',
  'Acceso desde computadora, tablet o celular',
  'Contenidos organizados por módulos y lecciones',
];

export function HomePage({
  onNavigate,
  onSelectSchool,
  onSelectCourse,
}: HomePageProps) {
  const scrollToPrograms = () => {
    const el = document.getElementById('programas-academicos');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full bg-white text-[#0F172A] overflow-x-clip">
      {/* 1. LUMINOUS WHITE HERO — AULEVORA ACADEMIA DIGITAL */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-8%] w-[620px] h-[620px] rounded-full opacity-25 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(118,83,214,0.35) 0%, rgba(0,184,217,0.22) 55%, transparent 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-160px] left-[-6%] w-[460px] h-[460px] rounded-full opacity-20 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(200,61,255,0.24) 0%, rgba(118,83,214,0.14) 60%, transparent 75%)',
          }}
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F8FC] border border-slate-200 text-xs font-mono-tabular text-[#7653D6] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#00B8D9]" />
                <span>AULEVORA — ACADEMIA DIGITAL · MODALIDAD 100 % ASÍNCRONA</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.06]">
                Aprende.{' '}
                <span className="nexus-text-gradient">Crea.</span>{' '}
                Transforma.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-[56ch]">
                Formación digital práctica diseñada para principiantes que quieren dominar nuevas
                habilidades desde cero, a su propio ritmo y sin depender de horarios fijos ni
                clases en vivo.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToPrograms}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold cursor-pointer"
                >
                  Explorar programas académicos
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('acceso')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-secondary text-sm sm:text-base font-semibold cursor-pointer"
                >
                  Entrar a mi Campus
                </button>
              </div>

              {/* Clean Key Facts Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 max-w-xl">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0F172A]">8</p>
                  <p className="text-xs text-[#64748B]">Programas oficiales</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#7653D6]">$250 MXN</p>
                  <p className="text-xs text-[#64748B]">Precio por programa</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0284C7]">100 %</p>
                  <p className="text-xs text-[#64748B]">Modalidad asíncrona</p>
                </div>
              </div>
            </div>

            {/* Right Official Logo Showcase Card */}
            <div className="lg:col-span-5 relative z-10">
              <div className="rounded-3xl bg-[#F6F8FC] border border-slate-200 p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.16)] space-y-6">
                <div className="aulevora-dark-surface rounded-2xl p-6 sm:p-8 flex items-center justify-center border border-[#7653D6]/30 shadow-inner">
                  <img
                    src={aulevoraLogo}
                    alt="Logotipo oficial de AULEVORA — Academia Digital"
                    className="w-full max-w-[300px] h-auto object-contain"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="flex items-center gap-1.5 text-[#7653D6] font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>A tu ritmo</span>
                    </div>
                    <p className="text-[#475569]">Sin horarios ni clases en vivo.</p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="flex items-center gap-1.5 text-[#0284C7] font-semibold">
                      <Laptop className="w-3.5 h-3.5" />
                      <span>Multi-dispositivo</span>
                    </div>
                    <p className="text-[#475569]">Progreso guardado en tu cuenta.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MODALIDAD EDUCATIVA: 100 % ASÍNCRONA */}
      <section className="bg-[#F6F8FC] border-b border-slate-200 py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 font-mono-tabular text-[11px] font-semibold uppercase text-[#7653D6]">
                Modalidad educativa oficial
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                100 % Asíncrona: aprende sin horarios fijos
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                En AULEVORA aprendes a tu propio ritmo. Accede a los contenidos digitales disponibles
                desde cualquier lugar, organiza tus tiempos y avanza de acuerdo con tu
                disponibilidad. Nuestra modalidad asíncrona te permite aprender sin depender de
                horarios establecidos ni clases en vivo.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ASYNC_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-2.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7653D6] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#0F172A] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. CATÁLOGO ÚNICO: PROGRAMAS ACADÉMICOS (EXACTAMENTE 8 PROGRAMAS AU-*) */}
      <section id="programas-academicos" className="bg-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#7653D6]">
                Oferta Oficial · 8 Programas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                PROGRAMAS ACADÉMICOS
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Explora nuestros programas y desarrolla nuevas habilidades con experiencias de
                aprendizaje diseñadas para aplicar tus conocimientos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalogo')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold cursor-pointer self-start md:self-auto"
            >
              Filtrar catálogo
              <ArrowRight className="w-4 h-4 text-[#7653D6]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((course) => {
              const school = SCHOOLS.find((s) => s.id === course.schoolId);
              return (
                <article
                  key={course.id}
                  className="group rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#7653D6]/45 transition-all flex flex-col overflow-hidden"
                >
                  <div className="relative">
                    <CourseVisualBanner
                      imageUrl={school?.imageUrl || ''}
                      imageAlt={school?.imageAlt || course.title}
                      accentHex={school?.accentHex || '#7653D6'}
                      courseCode={course.code}
                      schoolShortName={school?.shortName || 'AULEVORA'}
                      level="100 % Asíncrona"
                      title={course.title}
                      className="h-36"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] font-mono-tabular text-[11px] font-bold shadow-xs border border-slate-200">
                      {course.priceLabel || '$250 MXN'}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tabular">
                        <span className="px-2 py-0.5 rounded-md bg-[#7653D6]/10 text-[#7653D6] font-semibold">
                          {course.code}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#00B8D9]/10 text-[#0284C7] font-medium">
                          100 % Asíncrona
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-[#0F172A] leading-snug group-hover:text-[#7653D6] transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                        {course.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#7653D6]" />
                          {course.modules.length} módulos
                        </span>
                        <span className="truncate max-w-[130px]">{school?.shortName}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectCourse(course.id)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
                      >
                        Consultar programa
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA AULEVORA */}
      <section className="bg-[#F6F8FC] border-t border-slate-200 py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Proceso simple y transparente
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              ¿Cómo funciona AULEVORA?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: BookOpen,
                title: 'Elige tu programa ($250 MXN)',
                desc: 'Consulta el temario completo, objetivos y proyecto final de cualquiera de los 8 programas oficiales y solicita tu inscripción.',
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Confirmación y acceso con Google',
                desc: 'Una vez verificado tu pago, inicia sesión con tu cuenta de Google y administración habilita el programa en tu campus personal.',
              },
              {
                step: '03',
                icon: Laptop,
                title: 'Aprende, practica y guarda tu avance',
                desc: 'Estudia a tu ritmo con lecciones estructuradas, actividades interactivas, evaluaciones con retroalimentación y progreso sincronizado.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-bold text-[#7653D6]">
                      PASO {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-[#0284C7]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Areas quick strip */}
          <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <AulevoraLogo size="sm" showText={false} />
              <div className="space-y-0.5">
                <p className="font-display text-base font-bold text-[#0F172A]">
                  Cinco áreas de formación digital
                </p>
                <p className="text-xs text-[#64748B]">{ACADEMIC_TRANSPARENCY_NOTICE}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {SCHOOLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSchool(s.id)}
                  className="px-3 py-1.5 rounded-lg bg-[#F6F8FC] hover:bg-[#7653D6]/10 border border-slate-200 text-xs font-medium text-[#0F172A] hover:text-[#7653D6] transition-colors cursor-pointer"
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
