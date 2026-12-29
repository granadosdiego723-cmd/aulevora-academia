import { useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  Shield,
  Users,
  Video,
} from 'lucide-react';
import { COURSES, SCHOOLS } from '../data/academyData';
import type {
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseLiveSessionRecord,
  EnrollmentRecord,
  FacultyResourceRecord,
  InstructorAssignmentRecord,
  ManagedCourseRecord,
  PageRoute,
  UserProfileRecord,
} from '../types/academy';

type PreviewView = 'student' | 'instructor' | 'admin';

interface PortalPreviewPanelProps {
  users: UserProfileRecord[];
  enrollments: EnrollmentRecord[];
  assignments: InstructorAssignmentRecord[];
  authorizations: CourseAuthorizationRecord[];
  managedCourses: ManagedCourseRecord[];
  resources: FacultyResourceRecord[];
  assessments: CourseAssessmentRecord[];
  liveSessions: CourseLiveSessionRecord[];
  certificatesCount: number;
  confirmedRevenueUsd: number;
  onNavigate: (route: PageRoute) => void;
}

export function PortalPreviewPanel({
  users,
  enrollments,
  assignments,
  authorizations,
  managedCourses,
  resources,
  assessments,
  liveSessions,
  certificatesCount,
  confirmedRevenueUsd,
  onNavigate,
}: PortalPreviewPanelProps) {
  const [view, setView] = useState<PreviewView>('student');

  const activeAuthorizations = authorizations.filter((a) => a.status === 'active');
  const activeAssignments = assignments.filter((a) => a.status === 'active');
  const pendingEnrollments = enrollments.filter((e) => e.status === 'recibida').length;
  const studentCount = users.filter((u) => u.role === 'STUDENT').length;
  const instructorCount = users.filter((u) => u.role === 'INSTRUCTOR' && u.status === 'active').length;

  const sampleCourse = COURSES[0];

  return (
    <div className="space-y-6">
      {/* Strict Non-Impersonation Read-Only Banner */}
      <div className="bg-[#101426] hairline-border border-[#00E5FF]/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-mono-tabular text-xs text-[#00E5FF] uppercase tracking-wider">
              PORTAL PREVIEW · MODO SOLO LECTURA (NO SUPLANTACIÓN)
            </p>
            <p className="text-xs text-[#9BA3BE] leading-relaxed max-w-2xl">
              Inspección visual exclusiva para <span className="text-[#F4F5FA]">SUPER_ADMIN</span>. No suplanta identidades reales, no modifica registros de Firestore y mantiene intactos los controles de seguridad y permisos RBAC.
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#9BA3BE] shrink-0">
          <Lock className="w-3.5 h-3.5 text-[#C83DFF]" />
          Escrituras bloqueadas
        </div>
      </div>

      {/* View Selector */}
      <div className="inline-flex flex-wrap gap-2 bg-[#101426] hairline-border rounded-xl p-1.5">
        {[
          {
            id: 'student' as PreviewView,
            label: 'Vista de Estudiante (AULEVORA CAMPUS)',
            icon: GraduationCap,
          },
          {
            id: 'instructor' as PreviewView,
            label: 'Vista de Docente (AULEVORA FACULTY)',
            icon: BookOpen,
          },
          {
            id: 'admin' as PreviewView,
            label: 'Vista Administrativa (AULEVORA ADMIN)',
            icon: Shield,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#7653D6] text-[#F4F5FA]'
                  : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Read-Only Preview Frame */}
      <div className="bg-[#090B14] hairline-border rounded-xl overflow-hidden">
        <div className="px-5 py-3 bg-[#101426] border-b border-[rgba(244,245,250,0.09)] flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
            SIMULADOR VISUAL ·{' '}
            {view === 'student'
              ? '/campus · Rol visualizado: STUDENT'
              : view === 'instructor'
              ? '/faculty · Rol visualizado: INSTRUCTOR'
              : '/admin · Rol visualizado: SUPER_ADMIN'}
          </p>
          <span className="font-mono-tabular text-[11px] text-[#00E5FF]">
            Datos agregados reales de Firebase · Acciones deshabilitadas
          </span>
        </div>

        <div className="p-6 space-y-6">
          {view === 'student' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 bg-[#101426] hairline-border rounded-xl p-4 space-y-3">
                <div className="pb-3 border-b border-[rgba(244,245,250,0.09)]">
                  <p className="font-mono-tabular text-[10px] text-[#00E5FF]">STUDENT (PREVIEW)</p>
                  <p className="font-display text-sm font-semibold text-[#F4F5FA]">AULEVORA CAMPUS</p>
                </div>
                {['Cursos autorizados', 'Mis solicitudes', 'Workshops y consultas', 'Certificados y membresía', 'Mi perfil'].map(
                  (label, idx) => (
                    <div
                      key={label}
                      className={`px-3 py-2 rounded-lg text-xs ${
                        idx === 0
                          ? 'bg-[#090B14] text-[#00E5FF] hairline-border'
                          : 'text-[#9BA3BE]'
                      }`}
                    >
                      {label}
                    </div>
                  )
                )}
              </div>

              <div className="lg:col-span-9 space-y-5">
                <div className="grid grid-cols-3 bg-[#101426] hairline-border rounded-xl divide-x divide-[rgba(244,245,250,0.09)]">
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Autorizaciones activas (global)</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#00E5FF]">
                      {activeAuthorizations.length}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Certificados emitidos</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#C83DFF]">
                      {certificatesCount}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Sesiones LIVE registradas</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#F4F5FA]">
                      {liveSessions.length}
                    </p>
                  </div>
                </div>

                <div className="bg-[#101426] hairline-border rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                        {sampleCourse.code} · Estructura de curso autorizado
                      </p>
                      <h4 className="font-display text-base font-semibold text-[#F4F5FA]">
                        {sampleCourse.title}
                      </h4>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                      Solo lectura
                    </span>
                  </div>
                  <p className="text-xs text-[#9BA3BE] leading-relaxed">
                    Cuando un estudiante tiene un curso autorizado en su cuenta, visualiza exclusivamente sus lecciones publicadas, materiales con enlaces validados, evaluaciones publicadas, sus propias calificaciones y el calendario de sesiones LIVE del curso.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                    {[
                      { icon: Layers, label: 'Temario y lecciones', note: 'Solo publicadas' },
                      { icon: FileText, label: 'Materiales', note: `${resources.length} globales` },
                      { icon: Award, label: 'Evaluaciones y notas', note: 'Aisladas por UID' },
                      { icon: Video, label: 'Calendario LIVE', note: `${liveSessions.length} programadas` },
                    ].map((block) => {
                      const Icon = block.icon;
                      return (
                        <div
                          key={block.label}
                          className="p-3 rounded-lg bg-[#090B14] hairline-border space-y-1"
                        >
                          <Icon className="w-4 h-4 text-[#00E5FF]" />
                          <p className="text-xs font-medium text-[#F4F5FA]">{block.label}</p>
                          <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">{block.note}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : view === 'instructor' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 bg-[#101426] hairline-border rounded-xl p-4 space-y-3">
                <div className="pb-3 border-b border-[rgba(244,245,250,0.09)]">
                  <p className="font-mono-tabular text-[10px] text-[#C83DFF]">INSTRUCTOR (PREVIEW)</p>
                  <p className="font-display text-sm font-semibold text-[#F4F5FA]">AULEVORA FACULTY</p>
                </div>
                <div className="px-3 py-2 rounded-lg text-xs bg-[#090B14] text-[#00E5FF] hairline-border">
                  Dashboard Docente
                </div>
                <p className="font-mono-tabular text-[10px] text-[#9BA3BE] pt-1">
                  CURSOS ASIGNADOS ({activeAssignments.length})
                </p>
                {activeAssignments.length === 0 ? (
                  <p className="text-xs text-[#9BA3BE]">
                    Sin asignaciones activas aún. Asigna cursos en Gestión de Docentes.
                  </p>
                ) : (
                  activeAssignments.slice(0, 4).map((a) => (
                    <div
                      key={a.id}
                      className="px-3 py-2 rounded-lg text-xs text-[#9BA3BE] bg-[#090B14]/40"
                    >
                      <p className="font-mono-tabular text-[10px] text-[#C83DFF]">{a.courseCode}</p>
                      <p className="truncate text-[#F4F5FA]">{a.courseTitle}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="lg:col-span-9 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#101426] hairline-border rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,245,250,0.09)]">
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Docentes activos</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#C83DFF]">
                      {instructorCount}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Asignaciones activas</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#00E5FF]">
                      {activeAssignments.length}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Evaluaciones creadas</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#F4F5FA]">
                      {assessments.length}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9BA3BE]">Sesiones LIVE</p>
                    <p className="font-mono-tabular text-xl font-semibold text-[#F4F5FA]">
                      {liveSessions.length}
                    </p>
                  </div>
                </div>

                <div className="bg-[#101426] hairline-border rounded-xl p-5 space-y-4">
                  <p className="font-display text-base font-semibold text-[#F4F5FA]">
                    Herramientas docentes aisladas por curso asignado
                  </p>
                  <p className="text-xs text-[#9BA3BE] leading-relaxed">
                    Cada docente solo puede consultar y editar contenido de los cursos presentes en su documento de asignación activa. No puede acceder a AULEVORA CONTROL, AULEVORA ADMIN ni a correos o datos personales privados de estudiantes.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { icon: Layers, title: 'Módulos y Lecciones', desc: 'Crear, editar y publicar' },
                      { icon: FileText, title: 'Materiales', desc: 'Guías, ejercicios y enlaces HTTPS' },
                      { icon: ClipboardCheck, title: 'Evaluaciones', desc: 'Quizzes, proyectos y rúbricas' },
                      { icon: Award, title: 'Calificaciones', desc: 'Puntaje, avance % y asistencia' },
                      { icon: CalendarDays, title: 'Calendario y LIVE', desc: 'Programación y enlaces en vivo' },
                      { icon: Users, title: 'Estudiantes', desc: 'Listado sin PII privado' },
                    ].map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <div
                          key={tool.title}
                          className="p-3 rounded-lg bg-[#090B14] hairline-border space-y-1"
                        >
                          <Icon className="w-4 h-4 text-[#C83DFF]" />
                          <p className="text-xs font-medium text-[#F4F5FA]">{tool.title}</p>
                          <p className="text-[11px] text-[#9BA3BE]">{tool.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#101426] hairline-border rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,245,250,0.09)]">
                <div className="p-4">
                  <p className="text-[11px] text-[#9BA3BE]">Estudiantes</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#00E5FF]">
                    {studentCount}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#9BA3BE]">Solicitudes pendientes</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#C83DFF]">
                    {pendingEnrollments}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#9BA3BE]">Cursos (Base + Admin)</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#F4F5FA]">
                    {COURSES.length + managedCourses.length}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#9BA3BE]">Ingresos confirmados</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#00E5FF]">
                    ${confirmedRevenueUsd.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="bg-[#101426] hairline-border rounded-xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-[#F4F5FA]">
                      Módulos operativos disponibles en AULEVORA ADMIN (11 áreas)
                    </p>
                    <p className="text-xs text-[#9BA3BE]">
                      Esta es una vista previa de resumen. Para ejecutar cambios administrativos reales, abre el portal AULEVORA ADMIN autenticado con tu sesión SUPER_ADMIN.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-xs font-medium text-[#F4F5FA] transition-colors cursor-pointer shrink-0"
                  >
                    Ir al portal real AULEVORA ADMIN
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs">
                  {[
                    `Estudiantes (${studentCount})`,
                    `Docentes (${instructorCount})`,
                    `Escuelas (${SCHOOLS.length})`,
                    `Cursos (${COURSES.length + managedCourses.length})`,
                    'Talleres',
                    `Inscripciones (${enrollments.length})`,
                    `Evaluaciones (${assessments.length})`,
                    `Recursos (${resources.length})`,
                    'Membresías',
                    'Pagos',
                    `Certificados (${certificatesCount})`,
                  ].map((mod) => (
                    <div
                      key={mod}
                      className="px-3 py-2.5 rounded-lg bg-[#090B14] hairline-border text-[#F4F5FA] font-mono-tabular text-[11px]"
                    >
                      {mod}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
