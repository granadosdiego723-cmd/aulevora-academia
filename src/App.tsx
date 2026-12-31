import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { LegalDocSlug, PageRoute, SchoolId } from './types/academy';
import { isValidCollectionCourseCode, type CollectionCourseCode } from './data/collectionBridge';
import { LEGAL_DOC_SLUGS } from './data/legalCatalog';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { PortalGuard } from './components/PortalGuard';
import { NEXUS_EASE, NexusLoader, PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import {
  CinematicCursor,
  MagneticButton,
} from './components/CinematicPrimitives';
import {
  EditorialArchitecturalBackdrop,
  resolveEditorialBackdropVariant,
} from './components/EditorialArchitecturalBackdrop';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for faster initial page load
const AssistantPanel = lazy(() =>
  import('./components/AssistantPanel').then((m) => ({ default: m.AssistantPanel }))
);
const AcademyPage = lazy(() =>
  import('./pages/AcademyPage').then((m) => ({ default: m.AcademyPage }))
);
const SchoolsPage = lazy(() =>
  import('./pages/SchoolsPage').then((m) => ({ default: m.SchoolsPage }))
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const CollectionPage = lazy(() =>
  import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage }))
);
const CourseDetailPage = lazy(() =>
  import('./pages/CourseDetailPage').then((m) => ({ default: m.CourseDetailPage }))
);
const WorkshopsPage = lazy(() =>
  import('./pages/WorkshopsPage').then((m) => ({ default: m.WorkshopsPage }))
);
const FreeLabPage = lazy(() =>
  import('./pages/FreeLabPage').then((m) => ({ default: m.FreeLabPage }))
);
const AdmissionsPage = lazy(() =>
  import('./pages/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AccessPage = lazy(() =>
  import('./pages/AccessPage').then((m) => ({ default: m.AccessPage }))
);
const LegalCenterPage = lazy(() =>
  import('./pages/LegalCenterPage').then((m) => ({ default: m.LegalCenterPage }))
);
const ControlPage = lazy(() =>
  import('./pages/ControlPage').then((m) => ({ default: m.ControlPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const FacultyPage = lazy(() =>
  import('./pages/FacultyPage').then((m) => ({ default: m.FacultyPage }))
);
const CampusPage = lazy(() =>
  import('./pages/CampusPage').then((m) => ({ default: m.CampusPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const VerifyCertificatePage = lazy(() =>
  import('./pages/VerifyCertificatePage').then((m) => ({ default: m.VerifyCertificatePage }))
);

const VALID_ROUTES: PageRoute[] = [
  'inicio',
  'academia',
  'escuelas',
  'catalogo',
  'coleccion',
  'curso',
  'talleres',
  'freelab',
  'asistente',
  'inscripciones',
  'contacto',
  'acceso',
  'legal',
  'verificar',
  'control',
  'admin',
  'faculty',
  'campus',
];

const PORTAL_ROUTES: PageRoute[] = ['control', 'admin', 'faculty', 'campus'];

interface ParsedAppRoute {
  route: PageRoute;
  param: string | null;
  invalidPath?: string;
  openCoursePreview?: boolean;
}

function safeDecodeRouteParam(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

function parseHashRoute(): ParsedAppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const raw = window.location.hash.replace(/^#\/?/, '').trim();

  if (pathname !== '/' && pathname !== '/index.html' && !raw) {
    const previewMatch = pathname.match(/^\/preview\/([A-Za-z0-9_-]+)$/i);
    if (previewMatch) {
      const courseId = safeDecodeRouteParam(previewMatch[1]);
      return courseId
        ? { route: 'curso', param: courseId, openCoursePreview: true }
        : { route: 'not-found', param: null, invalidPath: pathname };
    }

    const pathMatch = pathname.match(/^\/verificar(?:\/([A-Za-z0-9-]+))?$/i);
    if (pathMatch) {
      const folio = pathMatch[1] ? safeDecodeRouteParam(pathMatch[1]) : null;
      return {
        route: 'verificar',
        param: folio ? folio.toUpperCase() : null,
      };
    }
    return { route: 'not-found', param: null, invalidPath: pathname };
  }

  if (!raw) return { route: 'inicio', param: null };
  const segments = raw.split('/');
  const [segment, rawParam] = segments;
  if (segments.length > 2 || !segment) {
    return { route: 'not-found', param: null, invalidPath: `#/${raw}` };
  }

  const param = rawParam ? safeDecodeRouteParam(rawParam) : null;
  if (rawParam && param === null) {
    return { route: 'not-found', param: null, invalidPath: `#/${raw}` };
  }

  if (segment === 'preview' && param) {
    return { route: 'curso', param, openCoursePreview: true };
  }

  if (VALID_ROUTES.includes(segment as PageRoute)) {
    if (segment === 'coleccion' && param && !isValidCollectionCourseCode(param.toUpperCase())) {
      return { route: 'not-found', param: null, invalidPath: `#/${raw}` };
    }
    return { route: segment as PageRoute, param };
  }

  return { route: 'not-found', param: null, invalidPath: `#/${raw}` };
}

function RouteSuspenseFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-5">
      <NexusLoader label="Cargando AULEVORA..." />
    </div>
  );
}

function NexusAppShell() {
  const initial = parseHashRoute();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [invalidPath, setInvalidPath] = useState<string>(initial.invalidPath ?? '');
  const [previewCourseOnRoute, setPreviewCourseOnRoute] = useState(Boolean(initial.openCoursePreview));
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initial.route === 'curso' && initial.param ? initial.param : 'ai-intro-ia-cero'
  );
  const [selectedCollectionCode, setSelectedCollectionCode] = useState<string | null>(
    initial.route === 'coleccion' && initial.param ? initial.param.toUpperCase() : null
  );
  const [selectedLegalSlug, setSelectedLegalSlug] = useState<LegalDocSlug>(
    initial.route === 'legal' &&
      initial.param &&
      LEGAL_DOC_SLUGS.includes(initial.param as LegalDocSlug)
      ? (initial.param as LegalDocSlug)
      : 'aviso-privacidad-integral'
  );
  const [verifyFolio, setVerifyFolio] = useState<string | null>(
    initial.route === 'verificar' && initial.param ? initial.param.toUpperCase() : null
  );
  const [focusedSchoolId, setFocusedSchoolId] = useState<SchoolId | null>(null);
  const [catalogSchoolFilter, setCatalogSchoolFilter] = useState<SchoolId | 'all'>('all');
  const [enrollmentCourseId, setEnrollmentCourseId] = useState<string | null>(null);

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantPresetPrompt, setAssistantPresetPrompt] = useState<string | null>(null);

  const navigate = useCallback((nextRoute: PageRoute, param?: string | null) => {
    setRoute(nextRoute);
    setInvalidPath('');
    setPreviewCourseOnRoute(false);
    const nextHash = param ? `#/${nextRoute}/${param}` : `#/${nextRoute}`;
    const isNonRootPath =
      window.location.pathname !== '/' && window.location.pathname !== '/index.html';
    if (isNonRootPath) {
      window.history.pushState(null, '', `/${nextHash}`);
    } else if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash || window.location.hash === '#/' || window.location.hash === '#/inicio') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onLocationChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setInvalidPath(parsed.invalidPath ?? '');
      setPreviewCourseOnRoute(Boolean(parsed.openCoursePreview));
      if (parsed.route === 'curso' && parsed.param) {
        setSelectedCourseId(parsed.param);
      }
      if (parsed.route === 'coleccion') {
        setSelectedCollectionCode(parsed.param ? parsed.param.toUpperCase() : null);
      } else {
        setSelectedCollectionCode(null);
      }
      if (
        parsed.route === 'legal' &&
        parsed.param &&
        LEGAL_DOC_SLUGS.includes(parsed.param as LegalDocSlug)
      ) {
        setSelectedLegalSlug(parsed.param as LegalDocSlug);
      }
      if (parsed.route === 'verificar') {
        setVerifyFolio(parsed.param ? parsed.param.toUpperCase() : null);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    // pushState does not emit hashchange; browser Back/Forward emits popstate.
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const handleOpenLegalDoc = useCallback(
    (slug?: LegalDocSlug) => {
      const target: LegalDocSlug =
        slug && LEGAL_DOC_SLUGS.includes(slug) ? slug : 'aviso-privacidad-integral';
      setSelectedLegalSlug(target);
      navigate('legal', target);
    },
    [navigate]
  );

  const handleSelectSchool = (schoolId: SchoolId) => {
    setFocusedSchoolId(schoolId);
    navigate('escuelas', schoolId);
  };

  const handleExploreSchoolCatalog = (schoolId: SchoolId) => {
    setCatalogSchoolFilter(schoolId);
    navigate('catalogo');
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigate('curso', courseId);
  };

  const handleOpenCollectionCourse = (code: CollectionCourseCode) => {
    setSelectedCollectionCode(code);
    navigate('coleccion', code);
  };

  const handleStartEnrollment = (courseId: string) => {
    setEnrollmentCourseId(courseId);
    navigate('inscripciones');
  };

  const handleOpenAssistant = (presetPrompt?: string) => {
    if (presetPrompt) {
      setAssistantPresetPrompt(presetPrompt);
    }
    setAssistantOpen(true);
  };

  const handleVerifyFolio = useCallback(
    (folio: string) => {
      const clean = folio.trim().toUpperCase();
      setVerifyFolio(clean || null);
      navigate('verificar', clean || null);
    },
    [navigate]
  );

  const isPortalRoute = PORTAL_ROUTES.includes(route);
  const routeKey =
    route === 'curso'
      ? `curso-${selectedCourseId}`
      : route === 'coleccion'
      ? `coleccion-${selectedCollectionCode ?? 'index'}`
      : route === 'legal'
      ? `legal-${selectedLegalSlug}`
      : route === 'verificar'
      ? `verificar-${verifyFolio ?? 'search'}`
      : route;

  const backdropVariant = resolveEditorialBackdropVariant(route);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#05070E] text-[#F4F5FA]">
      <EditorialArchitecturalBackdrop variant={backdropVariant} />
      <CinematicCursor />
      {!isPortalRoute && <ScrollProgressBar />}

      <Navbar
        currentRoute={route}
        onNavigate={(nextRoute) => {
          if (nextRoute === 'catalogo') {
            setCatalogSchoolFilter('all');
          }
          if (nextRoute === 'escuelas') {
            setFocusedSchoolId(null);
          }
          if (nextRoute === 'coleccion') {
            setSelectedCollectionCode(null);
          }
          navigate(nextRoute);
        }}
      />

      <main className="relative z-10 flex-1">
        <Suspense fallback={<RouteSuspenseFallback />}>
        <AnimatePresence mode="wait">
          <PageTransition routeKey={routeKey}>
            {route === 'inicio' && (
              <HomePage
                onNavigate={navigate}
                onSelectSchool={handleSelectSchool}
                onSelectCourse={handleSelectCourse}
                onOpenAssistant={handleOpenAssistant}
              />
            )}

            {route === 'academia' && <AcademyPage onNavigate={navigate} />}

            {route === 'escuelas' && (
              <SchoolsPage
                focusedSchoolId={focusedSchoolId}
                onSelectCourse={handleSelectCourse}
                onExploreSchoolCatalog={handleExploreSchoolCatalog}
              />
            )}

            {route === 'catalogo' && (
              <CatalogPage
                key={catalogSchoolFilter}
                initialSchoolFilter={catalogSchoolFilter}
                onSelectCourse={handleSelectCourse}
                onStartEnrollment={handleStartEnrollment}
              />
            )}

            {route === 'coleccion' && (
              <CollectionPage
                initialCourseCode={selectedCollectionCode}
                onSelectCourseCode={(code) => {
                  setSelectedCollectionCode(code);
                  navigate('coleccion', code);
                }}
                onNavigate={navigate}
                onVerifyFolio={handleVerifyFolio}
              />
            )}

            {route === 'curso' && (
              <CourseDetailPage
                courseId={selectedCourseId}
                openPreviewOnLoad={previewCourseOnRoute}
                onBack={() => navigate('catalogo')}
                onStartEnrollment={handleStartEnrollment}
                onAskAssistant={handleOpenAssistant}
                onOpenCollectionCourse={handleOpenCollectionCourse}
              />
            )}

            {route === 'talleres' && (
              <WorkshopsPage onOpenLegalDoc={handleOpenLegalDoc} onNavigate={navigate} />
            )}

            {route === 'freelab' && (
              <FreeLabPage
                onSelectCourse={handleSelectCourse}
                onStartEnrollment={handleStartEnrollment}
              />
            )}

            {route === 'asistente' && (
              <AssistantPanel
                mode="page"
                initialPrompt={assistantPresetPrompt}
                onClearInitialPrompt={() => setAssistantPresetPrompt(null)}
                onSelectCourse={handleSelectCourse}
                onGoToAdmissions={() => navigate('inscripciones')}
                onOpenLegalDoc={handleOpenLegalDoc}
                onGoToContact={() => navigate('contacto')}
              />
            )}

            {route === 'inscripciones' && (
              <AdmissionsPage
                preselectedCourseId={enrollmentCourseId}
                onNavigate={navigate}
                onOpenLegalDoc={handleOpenLegalDoc}
              />
            )}

            {route === 'contacto' && <ContactPage onNavigate={navigate} />}

            {route === 'acceso' && (
              <AccessPage
                onNavigate={navigate}
                onOpenLegalDoc={handleOpenLegalDoc}
                onResumePendingPurchase={(courseId) => handleStartEnrollment(courseId)}
              />
            )}

            {route === 'legal' && (
              <LegalCenterPage
                initialSlug={selectedLegalSlug}
                onSelectSlug={handleOpenLegalDoc}
                onNavigate={navigate}
              />
            )}

            {route === 'control' && (
              <PortalGuard
                portal="control"
                portalTitle="AULEVORA CONTROL"
                allowedRoles={['SUPER_ADMIN']}
                onNavigate={navigate}
              >
                <ControlPage onNavigate={navigate} />
              </PortalGuard>
            )}

            {route === 'admin' && (
              <PortalGuard
                portal="admin"
                portalTitle="AULEVORA ADMIN"
                allowedRoles={['SUPER_ADMIN']}
                onNavigate={navigate}
              >
                <AdminPage onNavigate={navigate} />
              </PortalGuard>
            )}

            {route === 'faculty' && (
              <PortalGuard
                portal="faculty"
                portalTitle="AULEVORA FACULTY"
                allowedRoles={['INSTRUCTOR']}
                onNavigate={navigate}
              >
                <FacultyPage onNavigate={navigate} />
              </PortalGuard>
            )}

            {route === 'verificar' && (
              <VerifyCertificatePage
                initialFolio={verifyFolio}
                onNavigate={navigate}
              />
            )}

            {route === 'campus' && (
              <PortalGuard
                portal="campus"
                portalTitle="AULEVORA CAMPUS"
                allowedRoles={['STUDENT']}
                onNavigate={navigate}
              >
                <CampusPage
                  onNavigate={navigate}
                  onSelectCourse={handleSelectCourse}
                  onOpenCollectionCourse={handleOpenCollectionCourse}
                  onVerifyFolio={handleVerifyFolio}
                />
              </PortalGuard>
            )}

            {route === 'not-found' && (
              <NotFoundPage invalidPath={invalidPath} onNavigate={navigate} />
            )}
          </PageTransition>
        </AnimatePresence>
        </Suspense>
      </main>

      <Footer
        onNavigate={navigate}
        onSelectSchool={handleSelectSchool}
        onOpenLegalDoc={handleOpenLegalDoc}
      />

      {/* Persistent AULEVORA AI Assistant Launcher (compact & non-intrusive across devices) */}
      {!isPortalRoute && route !== 'asistente' && !assistantOpen && (
        <div className="fixed bottom-[3.65rem] sm:bottom-[4.25rem] right-3 sm:right-4 z-40 no-print">
          <MagneticButton>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: NEXUS_EASE }}
              onClick={() => setAssistantOpen(true)}
              aria-label="Abrir Asistente AULEVORA"
              className="inline-flex items-center gap-1.5 p-2.5 sm:px-3 sm:py-2 rounded-full nexus-surface-interactive border border-[#3B82F6]/50 text-[#F4F5FA] shadow-[0_10px_24px_-10px_rgba(37,99,235,0.55)] cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#60A5FA]" />
              <span className="hidden sm:inline font-accent text-xs font-semibold tracking-wide text-[#FFFFFF]">
                <span className="xl:hidden">Asistente</span>
                <span className="hidden xl:inline">Asistente AULEVORA</span>
              </span>
            </motion.button>
          </MagneticButton>
        </div>
      )}

      {/* Slide-Over AULEVORA AI Assistant Drawer */}
      <AnimatePresence>
        {assistantOpen && !isPortalRoute && route !== 'asistente' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/65"
            role="dialog"
            aria-modal="true"
            aria-label="Asistente AULEVORA"
          >
            <div
              className="flex-1"
              onClick={() => setAssistantOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: 420 }}
              animate={{ x: 0 }}
              exit={{ x: 420 }}
              transition={{ duration: 0.28, ease: NEXUS_EASE }}
              className="w-full max-w-[440px] h-full"
            >
              <Suspense fallback={<RouteSuspenseFallback />}>
                <AssistantPanel
                  mode="drawer"
                  initialPrompt={assistantPresetPrompt}
                  onClearInitialPrompt={() => setAssistantPresetPrompt(null)}
                  onClose={() => setAssistantOpen(false)}
                  onSelectCourse={handleSelectCourse}
                  onGoToAdmissions={() => {
                    setAssistantOpen(false);
                    navigate('inscripciones');
                  }}
                  onOpenLegalDoc={handleOpenLegalDoc}
                  onGoToContact={() => {
                    setAssistantOpen(false);
                    navigate('contacto');
                  }}
                />
              </Suspense>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {!isPortalRoute && !assistantOpen && <WhatsAppFloatingButton onNavigate={navigate} />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <NexusAppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
