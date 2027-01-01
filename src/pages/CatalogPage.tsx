import { lazy, Suspense, useMemo, useState } from 'react';
import { Clock, Eye, Layers, RotateCcw, Search, ShoppingBag } from 'lucide-react';
import { ACADEMIC_TRANSPARENCY_NOTICE, COURSES, SCHOOLS } from '../data/academyData';
import type { Course, SchoolId } from '../types/academy';
import { CourseVisualBanner } from '../components/MotionPrimitives';

const CoursePreviewModal = lazy(() =>
  import('../components/CoursePreviewModal').then((m) => ({ default: m.CoursePreviewModal }))
);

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
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);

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
    <div className="bg-[#060913] text-[#F5F7FA] min-h-[calc(100vh-4rem)] py-12 sm:py-16">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
        <header className="nexus-surface rounded-3xl p-6 sm:p-10 space-y-5">
          <p className="text-xs font-mono-tabular text-[#9BA3BE] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[#F87171] font-semibold">Modalidad Guiada</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FFFFFF] font-semibold">3 Sábados en Vivo</span>
            <span aria-hidden="true">·</span>
            <span>2 módulos por sábado</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#60A5FA] font-semibold">
              Fecha de inicio al confirmar tu pago
            </span>
          </p>

          <div className="space-y-2 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFFFF] tracking-tight">
              Programas Académicos
            </h1>
            <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
              Explora nuestros {COURSES.length} programas guiados durante 3 sábados (2 módulos por sábado) con respaldo completo de guías, flashcards y constancia PDF en la plataforma ($250 MXN pago único). Al confirmar tu pago verás tu fecha de inicio dentro del curso.
            </p>
          </div>

          <div className="pt-4 border-t border-[#243049] flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#AEB8C6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, tema o código AU..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSchoolFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  schoolFilter === 'all'
                    ? 'bg-[#2563EB] text-[#FFFFFF]'
                    : 'bg-[#0E1422] text-[#C4CAD4] border border-[#243049] hover:text-[#FFFFFF]'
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
                        ? 'bg-[#2563EB] text-[#FFFFFF] font-semibold'
                        : 'bg-[#0E1422] text-[#C4CAD4] border border-[#243049] hover:text-[#FFFFFF]'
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
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs text-[#C4CAD4] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </header>

        {filteredCourses.length === 0 ? (
          <div className="nexus-surface rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#FFFFFF]">
              No encontramos programas con ese criterio
            </p>
            <p className="text-sm text-[#C4CAD4]">
              Prueba otra palabra clave o muestra los {COURSES.length} programas oficiales de AULEVORA.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSchoolFilter('all');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
            >
              Ver los {COURSES.length} programas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const school = SCHOOLS.find((s) => s.id === course.schoolId);
              return (
                <article
                  key={course.id}
                  className="group nexus-surface-interactive rounded-2xl h-full flex flex-col overflow-hidden transition-all duration-200"
                >
                  <div className="relative">
                    <CourseVisualBanner
                      imageUrl={school?.imageUrl || ''}
                      imageAlt={school?.imageAlt || course.title}
                      accentHex="#3B82F6"
                      courseCode={course.code}
                      schoolShortName={school?.shortName || 'AULEVORA'}
                      level="3 Sábados en Vivo"
                      title={course.title}
                      className="h-40"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#DC2626] text-[#FFFFFF] font-mono-tabular text-xs font-bold shadow-md">
                      $250 MXN
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-mono-tabular text-[#9BA3BE] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className="text-[#60A5FA] font-semibold">{course.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>3 Sábados en Vivo</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#93C5FD]">Respaldo en plataforma</span>
                      </p>

                      <h2 className="font-display text-base font-bold text-[#FFFFFF] leading-snug group-hover:text-[#60A5FA] transition-colors">
                        {course.title}
                      </h2>

                      <p className="text-xs text-[#C4CAD4] leading-relaxed line-clamp-3">
                        {course.summary}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[#243049] mt-auto">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#AEB8C6]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#60A5FA]" />
                          {course.modules.length} módulos · 2/sábado
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#F87171]" />
                          3 sábados guiados
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPreviewCourse(course)}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/14 hover:bg-emerald-500/24 text-emerald-300 border border-emerald-400/35 text-xs font-semibold transition-all duration-200 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver vista previa y flashcards
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course.id)}
                          className="min-h-[44px] inline-flex items-center justify-center px-3 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer"
                        >
                          Ver curso
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartEnrollment(course.id)}
                          className="min-h-[44px] inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl au-btn-red text-xs font-semibold cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Inscribirme
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="rounded-2xl bg-[#141B2D] border border-[#243049] p-5 text-xs text-[#AEB8C6] leading-relaxed">
          {ACADEMIC_TRANSPARENCY_NOTICE}
        </div>
      </div>

      {previewCourse && (
        <Suspense fallback={null}>
          <CoursePreviewModal
            course={previewCourse}
            onClose={() => setPreviewCourse(null)}
            onEnroll={onStartEnrollment}
            onViewFullDetail={onSelectCourse}
          />
        </Suspense>
      )}
    </div>
  );
}
