import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Layers, RotateCcw, Search } from 'lucide-react';
import { ACADEMIC_TRANSPARENCY_NOTICE, COURSES, SCHOOLS } from '../data/academyData';
import type { SchoolId } from '../types/academy';
import { CourseVisualBanner } from '../components/MotionPrimitives';

interface CatalogPageProps {
  initialSchoolFilter?: SchoolId | 'all';
  onSelectCourse: (courseId: string) => void;
  onStartEnrollment: (courseId: string) => void;
}

export function CatalogPage({
  initialSchoolFilter = 'all',
  onSelectCourse,
  onStartEnrollment,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState<SchoolId | 'all'>(initialSchoolFilter);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (schoolFilter !== 'all' && course.schoolId !== schoolFilter) return false;
      if (!q) return true;
      const school = SCHOOLS.find((s) => s.id === course.schoolId);
      const haystack = [
        course.title,
        course.code,
        course.category,
        course.summary,
        school?.name ?? '',
        school?.shortName ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, schoolFilter]);

  const hasActiveFilters = searchQuery.trim() !== '' || schoolFilter !== 'all';

  return (
    <div className="bg-[#F6F8FC] min-h-[calc(100vh-4rem)] py-12 sm:py-16">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Clean Header */}
        <header className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
            <span className="px-3 py-1 rounded-full bg-[#7653D6]/10 text-[#7653D6] font-semibold">
              AULEVORA — ACADEMIA DIGITAL
            </span>
            <span className="px-3 py-1 rounded-full bg-[#00B8D9]/10 text-[#0284C7] font-semibold">
              100 % ASÍNCRONA
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0F172A] font-semibold">
              $250 MXN POR PROGRAMA
            </span>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              PROGRAMAS ACADÉMICOS
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Explora nuestros programas y desarrolla nuevas habilidades con experiencias de
              aprendizaje diseñadas para aplicar tus conocimientos. Todos funcionan en modalidad
              100 % asíncrona, sin horarios fijos ni clases en vivo.
            </p>
          </div>

          {/* Search & Area Filter */}
          <div className="pt-3 border-t border-slate-200 flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, tema o código AU..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0F172A] focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSchoolFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  schoolFilter === 'all'
                    ? 'bg-[#7653D6] text-white'
                    : 'bg-[#F8FAFC] text-[#475569] border border-slate-200 hover:text-[#0F172A]'
                }`}
              >
                Todos ({COURSES.length})
              </button>
              {SCHOOLS.map((school) => {
                const count = COURSES.filter((c) => c.schoolId === school.id).length;
                if (count === 0) return null;
                const active = schoolFilter === school.id;
                return (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() => setSchoolFilter(school.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#7653D6] text-white font-semibold'
                        : 'bg-[#F8FAFC] text-[#475569] border border-slate-200 hover:text-[#0F172A]'
                    }`}
                  >
                    {school.shortName} ({count})
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSchoolFilter('all');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Exactly 8 Official AU-* Program Cards */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#0F172A]">
              No encontramos programas con ese criterio
            </p>
            <p className="text-sm text-[#64748B]">
              Prueba otra palabra clave o muestra los 8 programas oficiales de AULEVORA.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSchoolFilter('all');
              }}
              className="px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
            >
              Ver los 8 programas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => {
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
                      className="h-40"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] font-mono-tabular text-xs font-bold shadow-xs border border-slate-200">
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
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-medium">
                          Disponible
                        </span>
                      </div>

                      <h2 className="font-display text-base font-bold text-[#0F172A] leading-snug group-hover:text-[#7653D6] transition-colors">
                        {course.title}
                      </h2>

                      <p className="text-xs text-[#475569] leading-relaxed">{course.summary}</p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#7653D6]" />
                          {course.modules.length} módulos reales
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
                          {course.totalHours} h estimadas
                        </span>
                      </div>

                      <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Área: {school?.shortName}</span>
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course.id)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer"
                        >
                          Ver detalles
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartEnrollment(course.id)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
                        >
                          Inscribirme
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Institutional Transparency Notice */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 text-xs text-[#64748B] leading-relaxed">
          {ACADEMIC_TRANSPARENCY_NOTICE}
        </div>
      </div>
    </div>
  );
}
