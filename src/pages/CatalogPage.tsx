import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  ADVANCED_PATHWAYS,
  COURSES,
  SCHOOLS,
} from '../data/academyData';
import type {
  Modality,
  PublicationStatus,
  SchoolId,
} from '../types/academy';
import { CourseVisualBanner, RevealBlock } from '../components/MotionPrimitives';
import { KineticWordReveal, SpotlightTiltCard } from '../components/CinematicPrimitives';

interface CatalogPageProps {
  initialSchoolFilter?: SchoolId | 'all';
  onSelectCourse: (courseId: string) => void;
  onStartEnrollment: (courseId: string) => void;
}

const MODALITIES: Array<Modality | 'all'> = [
  'all',
  'En vivo síncrono',
  'Híbrido interactivo',
  'A tu ritmo guiado',
  'Laboratorio intensivo',
];

const PUBLICATION_STATUSES: Array<PublicationStatus | 'all'> = [
  'all',
  'Publicado — Catálogo Inicial',
  'Próxima apertura',
  'En preparación académica',
];

const DURATIONS = [
  { id: 'all', label: 'Todas las duraciones' },
  { id: '4', label: '4 semanas (propuesta)' },
  { id: '5', label: '5 semanas (propuesta)' },
  { id: '6', label: '6 semanas (propuesta)' },
] as const;

export function CatalogPage({
  initialSchoolFilter = 'all',
  onSelectCourse,
  onStartEnrollment,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState<SchoolId | 'all'>(initialSchoolFilter);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [modalityFilter, setModalityFilter] = useState<Modality | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PublicationStatus | 'all'>('all');
  const [durationFilter, setDurationFilter] = useState<'all' | '4' | '5' | '6'>('all');

  const availableCategories = useMemo(() => {
    const scope =
      schoolFilter === 'all'
        ? COURSES
        : COURSES.filter((course) => course.schoolId === schoolFilter);
    return Array.from(new Set(scope.map((course) => course.category))).sort((a, b) =>
      a.localeCompare(b, 'es')
    );
  }, [schoolFilter]);

  const effectiveCategoryFilter =
    categoryFilter !== 'all' && availableCategories.includes(categoryFilter)
      ? categoryFilter
      : 'all';

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (schoolFilter !== 'all' && course.schoolId !== schoolFilter) return false;
      if (effectiveCategoryFilter !== 'all' && course.category !== effectiveCategoryFilter) {
        return false;
      }
      if (modalityFilter !== 'all' && course.modality !== modalityFilter) return false;
      if (statusFilter !== 'all' && course.publicationStatus !== statusFilter) return false;
      if (durationFilter !== 'all' && String(course.durationWeeks) !== durationFilter) {
        return false;
      }

      if (q) {
        const school = SCHOOLS.find((s) => s.id === course.schoolId);
        const haystack = [
          course.title,
          course.code,
          course.category,
          course.summary,
          course.modality,
          course.level,
          course.publicationStatus,
          school?.name ?? '',
          school?.shortName ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [
    searchQuery,
    schoolFilter,
    effectiveCategoryFilter,
    modalityFilter,
    statusFilter,
    durationFilter,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    schoolFilter !== 'all' ||
    effectiveCategoryFilter !== 'all' ||
    modalityFilter !== 'all' ||
    statusFilter !== 'all' ||
    durationFilter !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSchoolFilter('all');
    setCategoryFilter('all');
    setModalityFilter('all');
    setStatusFilter('all');
    setDurationFilter('all');
  };

  const scrollToAdvancedPathways = () => {
    const el = document.getElementById('advanced-pathways');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle atmospheric header illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[360px] opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(118,83,214,0.65) 0%, rgba(0,229,255,0.28) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-16 space-y-14">
        {/* Editorial Catalog Header */}
        <section className="space-y-6 pb-10 border-b border-[rgba(244,245,250,0.09)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              Catálogo inicial · Nivel NEXUS 01 — STARTER
            </p>
            <button
              type="button"
              onClick={scrollToAdvancedPathways}
              className="inline-flex items-center gap-1.5 text-xs font-accent font-medium text-[#9BA3BE] hover:text-[#00E5FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              Ver NEXUS ADVANCED PATHWAYS (rutas futuras)
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <KineticWordReveal
                as="h1"
                text="Programas iniciales desde cero en cinco escuelas"
                highlightWords={['cero', 'escuelas']}
                className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.06] text-[clamp(2.35rem,4.4vw,3.85rem)]"
              />
              <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed">
                40 programas accesibles pensados para público general sin conocimientos previos. Formación práctica, clara y progresiva para aplicar tecnología, creatividad y habilidades humanas en la vida real.
              </p>
            </div>
            <div className="lg:text-right shrink-0">
              <p className="font-accent font-semibold text-2xl text-[#F4F5FA] font-mono-tabular">
                {filteredCourses.length}
                <span className="text-sm text-[#9BA3BE] font-normal"> / {COURSES.length}</span>
              </p>
              <p className="font-mono-tabular text-xs text-[#9BA3BE] whitespace-nowrap">
                {filteredCourses.length} de {COURSES.length} programas mostrados
              </p>
            </div>
          </div>

          <p className="text-xs text-[#9BA3BE]/85 max-w-4xl leading-relaxed">
            {ACADEMIC_TRANSPARENCY_NOTICE}
          </p>
        </section>

        {/* Search & Multi-Filter Control Deck */}
        <section
          aria-label="Buscador y filtros del catálogo"
          className="nexus-surface rounded-2xl p-5 sm:p-6 space-y-5"
        >
          {/* School Segmented Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSchoolFilter('all');
                setCategoryFilter('all');
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                schoolFilter === 'all'
                  ? 'nexus-btn-primary'
                  : 'bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] hairline-border'
              }`}
            >
              Todas las escuelas ({COURSES.length})
            </button>
            {SCHOOLS.map((school) => {
              const count = COURSES.filter((c) => c.schoolId === school.id).length;
              const active = schoolFilter === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  onClick={() => {
                    setSchoolFilter(school.id);
                    setCategoryFilter('all');
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'nexus-btn-primary'
                      : 'bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] hairline-border'
                  }`}
                >
                  {school.shortName} ({count})
                </button>
              );
            })}
          </div>

          {/* Search + Structured Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
            <div className="sm:col-span-2 lg:col-span-4 relative">
              <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, código o tema..."
                aria-label="Buscar programas"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] placeholder:text-[#9BA3BE]/70 hairline-border focus:border-[#00E5FF]"
              />
            </div>

            <div className="lg:col-span-2">
              <select
                value={effectiveCategoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filtrar por área temática"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                <option value="all" className="bg-[#090B14]">
                  Todas las áreas
                </option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#090B14]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={modalityFilter}
                onChange={(e) => setModalityFilter(e.target.value as Modality | 'all')}
                aria-label="Filtrar por modalidad"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {MODALITIES.map((mod) => (
                  <option key={mod} value={mod} className="bg-[#090B14]">
                    {mod === 'all' ? 'Todas las modalidades' : mod}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={durationFilter}
                onChange={(e) =>
                  setDurationFilter(e.target.value as 'all' | '4' | '5' | '6')
                }
                aria-label="Filtrar por duración propuesta"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {DURATIONS.map((dur) => (
                  <option key={dur.id} value={dur.id} className="bg-[#090B14]">
                    {dur.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as PublicationStatus | 'all')}
                aria-label="Filtrar por estado de publicación"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {PUBLICATION_STATUSES.map((st) => (
                  <option key={st} value={st} className="bg-[#090B14]">
                    {st === 'all' ? 'Todos los estados' : st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-end pt-1">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00E5FF] hover:text-[#F4F5FA] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpiar todos los filtros
              </button>
            </div>
          )}
        </section>

        {/* Visual Editorial Catalog Grid (40 NEXUS 01 — STARTER Programs) */}
        {filteredCourses.length === 0 ? (
          <div className="nexus-surface rounded-2xl p-12 text-center space-y-4">
            <p className="font-display text-xl font-semibold text-[#F4F5FA]">
              No encontramos programas con esa combinación de filtros
            </p>
            <p className="text-sm text-[#9BA3BE]">
              Ajusta tu búsqueda o restablece los filtros para explorar los {COURSES.length} programas iniciales de NEXUS 01 — STARTER.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 text-sm font-medium rounded-lg nexus-btn-primary cursor-pointer"
            >
              Mostrar todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const school = SCHOOLS.find((s) => s.id === course.schoolId);
              return (
                <SpotlightTiltCard
                  key={course.id}
                  accentHex={school?.accentHex ?? '#00E5FF'}
                  className="group nexus-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div
                      onClick={() => onSelectCourse(course.id)}
                      className="cursor-pointer"
                    >
                      <CourseVisualBanner
                        imageUrl={school?.imageUrl ?? ''}
                        imageAlt={school?.imageAlt ?? course.title}
                        accentHex={school?.accentHex ?? '#00E5FF'}
                        courseCode={course.code}
                        schoolShortName={school?.shortName ?? ''}
                        level={course.level}
                        title={course.title}
                        className="h-40"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <p className="text-xs text-[#9BA3BE]">
                        {school?.shortName} <span aria-hidden="true">/</span> {course.category}
                      </p>

                      <h2
                        onClick={() => onSelectCourse(course.id)}
                        className="font-display text-xl font-semibold text-[#F4F5FA] group-hover:text-[#22F3FF] transition-colors cursor-pointer leading-snug"
                      >
                        {course.title}
                      </h2>

                      <p className="text-sm text-[#9BA3BE] leading-relaxed">
                        {course.summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 px-6 pb-6 space-y-4">
                    <div className="pt-4 border-t border-[rgba(244,245,250,0.08)] space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[#9BA3BE]">{course.modality}</span>
                        <span className="font-mono-tabular text-[#F4F5FA] whitespace-nowrap">
                          {course.durationLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={
                            course.publicationStatus === 'Publicado — Catálogo Inicial'
                              ? 'text-[#22F3FF]'
                              : 'text-[#C83DFF]'
                          }
                        >
                          {course.publicationStatus}
                        </span>
                        <span className="font-mono-tabular text-[#9BA3BE] whitespace-nowrap">
                          {course.totalHours} h prácticas
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-lg nexus-btn-secondary whitespace-nowrap cursor-pointer"
                      >
                        Ver programa
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartEnrollment(course.id)}
                        className="px-4 py-2.5 text-xs font-medium rounded-lg nexus-btn-primary whitespace-nowrap cursor-pointer"
                      >
                        Solicitar
                      </button>
                    </div>
                  </div>
                </SpotlightTiltCard>
              );
            })}
          </div>
        )}

        {/* Separated Future Progression Section: NEXUS ADVANCED PATHWAYS (Not open for enrollment) */}
        <RevealBlock>
          <section
            id="advanced-pathways"
            aria-labelledby="advanced-pathways-heading"
            className="scroll-mt-24 pt-16 border-t border-[rgba(244,245,250,0.12)] space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-3">
                <p className="font-mono-tabular text-xs text-[#C83DFF]">
                  Hoja de ruta académica futura · No disponible para inscripción
                </p>
                <h2
                  id="advanced-pathways-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5FA]"
                >
                  NEXUS ADVANCED PATHWAYS
                </h2>
                <p className="text-sm text-[#9BA3BE] leading-relaxed max-w-3xl">
                  Estas rutas especializadas representan etapas posteriores de profundización técnica y profesional previstas para futuras fases académicas. Se presentan únicamente como referencia de progresión y no están abiertas a inscripción en esta etapa inicial.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                  {ADVANCED_PATHWAYS.length} rutas futuras en planificación
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ADVANCED_PATHWAYS.map((pathway) => {
                const school = SCHOOLS.find((s) => s.id === pathway.schoolId);
                return (
                  <article
                    key={pathway.id}
                    className="bg-[#0C1020] hairline-border rounded-2xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                        <span className="text-[#9BA3BE]">{pathway.code}</span>
                        <span style={{ color: school?.accentHex ?? '#C83DFF' }}>
                          {pathway.targetLevel}
                        </span>
                      </div>
                      <p className="text-xs text-[#9BA3BE]">{school?.name}</p>
                      <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
                        {pathway.title}
                      </h3>
                      <p className="text-sm text-[#9BA3BE] leading-relaxed">
                        {pathway.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[rgba(244,245,250,0.08)]">
                      <p className="text-xs text-[#9BA3BE]/85 leading-relaxed">
                        Ejes previstos: {pathway.focusAreas.join(' · ')}
                      </p>
                      <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                        {pathway.statusLabel}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </RevealBlock>
      </div>
    </div>
  );
}
