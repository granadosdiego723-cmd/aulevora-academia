import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ADVANCED_PATHWAYS, COURSES, SCHOOLS } from '../data/academyData';
import type { SchoolId } from '../types/academy';
import { SchoolMediaFrame } from '../components/SchoolMediaFrame';
import { RevealBlock } from '../components/MotionPrimitives';
import { KineticWordReveal } from '../components/CinematicPrimitives';

interface SchoolsPageProps {
  focusedSchoolId?: SchoolId | null;
  onSelectCourse: (courseId: string) => void;
  onExploreSchoolCatalog: (schoolId: SchoolId) => void;
}

export function SchoolsPage({
  focusedSchoolId,
  onSelectCourse,
  onExploreSchoolCatalog,
}: SchoolsPageProps) {
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (focusedSchoolId && sectionRefs.current[focusedSchoolId]) {
      sectionRefs.current[focusedSchoolId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [focusedSchoolId]);

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[680px] h-[380px] opacity-18 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,229,255,0.45) 0%, rgba(118,83,214,0.35) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-16 space-y-20">
        {/* Editorial Header */}
        <section className="space-y-6 pb-12 border-b border-[rgba(244,245,250,0.09)]">
          <p className="font-mono-tabular text-xs nexus-neon-cyan">
            Arquitectura académica · Cinco escuelas · {COURSES.length} programas activos
          </p>
          <KineticWordReveal
            as="h1"
            text="Cinco escuelas accesibles desde cero con lenguaje propio y enfoque práctico"
            highlightWords={['Cinco', 'práctico']}
            className="font-display font-bold tracking-tight nexus-neon-heading max-w-4xl leading-[1.06] text-[clamp(2.35rem,4.4vw,3.85rem)]"
          />
          <p className="text-sm sm:text-base text-[#9BA3BE] max-w-3xl leading-relaxed">
            Nuestra oferta reúne {COURSES.length} programas seleccionados de nivel NEXUS 01 — STARTER distribuidos en cinco escuelas multidisciplinarias, con precio individual de $250 MXN por programa y aprendizaje práctico paso a paso.
          </p>

          {/* Quick School Anchor Strip */}
          <div className="flex flex-wrap gap-2.5 pt-4">
            {SCHOOLS.map((school) => (
              <button
                key={school.id}
                type="button"
                onClick={() =>
                  sectionRefs.current[school.id]?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className={`px-4 py-2.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  focusedSchoolId === school.id
                    ? 'nexus-btn-primary'
                    : 'nexus-surface-interactive text-[#9BA3BE] hover:text-[#F4F5FA]'
                }`}
              >
                <span className="font-mono-tabular mr-2" style={{ color: school.accentHex }}>
                  {school.index}
                </span>
                {school.shortName}
              </button>
            ))}
          </div>
        </section>

        {/* Differentiated Editorial Compositions per School */}
        <div className="space-y-28">
          {SCHOOLS.map((school, idx) => {
            const schoolCourses = COURSES.filter((c) => c.schoolId === school.id);
            const futureRoutesCount = ADVANCED_PATHWAYS.filter((p) => p.schoolId === school.id).length;
            const isReversed = idx % 2 === 1;
            const isCinematicBanner = school.layoutVariant === 'cinematic-full';

            return (
              <RevealBlock key={school.id}>
                <section
                  ref={(el) => {
                    sectionRefs.current[school.id] = el;
                  }}
                  className="scroll-mt-24 pb-24 border-b border-[rgba(244,245,250,0.09)] last:border-b-0 space-y-12"
                >
                  {isCinematicBanner ? (
                    <div className="space-y-8">
                      <div className="group rounded-2xl overflow-hidden hairline-border">
                        <SchoolMediaFrame
                          src={school.imageUrl}
                          alt={school.imageAlt}
                          accentHex={school.accentHex}
                          title={school.name}
                          className="h-64 sm:h-80 lg:h-[420px] w-full"
                        />
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-6 space-y-3">
                          <p
                            className="font-mono-tabular text-xs font-medium"
                            style={{ color: school.accentHex }}
                          >
                            Escuela {school.index} · {school.accentLabel}
                          </p>
                          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
                            {school.name}
                          </h2>
                          <p className="font-accent text-base text-[#F4F5FA]/90">{school.tagline}</p>
                        </div>
                        <div className="lg:col-span-6 space-y-4">
                          <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed">
                            {school.description}
                          </p>
                          <p className="text-xs text-[#9BA3BE]">{school.editorialFocus}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                      <div
                        className={`lg:col-span-6 group rounded-2xl overflow-hidden hairline-border ${
                          isReversed ? 'lg:order-2' : ''
                        }`}
                      >
                        <SchoolMediaFrame
                          src={school.imageUrl}
                          alt={school.imageAlt}
                          accentHex={school.accentHex}
                          title={school.name}
                          className="h-64 sm:h-80 lg:h-full min-h-[340px] w-full"
                        />
                      </div>

                      <div
                        className={`lg:col-span-6 flex flex-col justify-between gap-6 ${
                          isReversed ? 'lg:order-1' : ''
                        }`}
                      >
                        <div className="space-y-4">
                          <p
                            className="font-mono-tabular text-xs font-medium"
                            style={{ color: school.accentHex }}
                          >
                            Escuela {school.index} · Enfoque accesible y práctico
                          </p>
                          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F5FA]">
                            {school.name}
                          </h2>
                          <p className="font-accent text-base text-[#F4F5FA]/90 leading-relaxed">
                            {school.tagline}
                          </p>
                          <p className="text-sm text-[#9BA3BE] leading-relaxed">
                            {school.description}
                          </p>
                        </div>

                        <div className="space-y-3 pt-5 border-t border-[rgba(244,245,250,0.09)]">
                          <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                            Habilidades clave desde cero
                          </p>
                          <ul className="space-y-2 text-sm text-[#F4F5FA]/88">
                            {school.competencies.map((comp) => (
                              <li key={comp} className="flex items-start gap-2.5">
                                <span
                                  className="font-mono-tabular text-xs mt-0.5"
                                  style={{ color: school.accentHex }}
                                >
                                  →
                                </span>
                                <span>{comp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 8 Initial Starter Programs per School */}
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                        {schoolCourses.length} programas NEXUS 01 — STARTER en {school.shortName}
                        {futureRoutesCount > 0
                          ? ` · ${futureRoutesCount} ruta${futureRoutesCount > 1 ? 's' : ''} futura${futureRoutesCount > 1 ? 's' : ''} en NEXUS ADVANCED PATHWAYS`
                          : ''}
                      </p>
                      <button
                        type="button"
                        onClick={() => onExploreSchoolCatalog(school.id)}
                        className="inline-flex items-center gap-1.5 font-accent text-xs font-medium text-[#00E5FF] hover:text-[#F4F5FA] transition-colors cursor-pointer whitespace-nowrap group"
                      >
                        Filtrar en catálogo completo
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {schoolCourses.map((course) => (
                        <article
                          key={course.id}
                          onClick={() => onSelectCourse(course.id)}
                          className="nexus-surface-interactive rounded-xl p-6 flex flex-col justify-between gap-4 cursor-pointer group"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-[#9BA3BE]">
                              <span style={{ color: school.accentHex }}>{course.code}</span>
                              <span>{course.publicationStatus}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F5FA] group-hover:text-[#00E5FF] transition-colors">
                              {course.title}
                            </h3>
                            <p className="text-sm text-[#9BA3BE] leading-relaxed">
                              {course.summary}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[rgba(244,245,250,0.08)] flex items-center justify-between gap-3 text-xs">
                            <span className="font-mono-tabular text-[#9BA3BE]">
                              {course.durationLabel} · {course.modality}
                            </span>
                            <span
                              className="font-accent font-medium whitespace-nowrap"
                              style={{ color: school.accentHex }}
                            >
                              Ver temario →
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </div>
  );
}
