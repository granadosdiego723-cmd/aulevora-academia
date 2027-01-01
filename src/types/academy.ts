export type SchoolId =
  | 'ai-technology'
  | 'education-human'
  | 'design-creative'
  | 'media-production'
  | 'business-innovation';

export type CourseLevel = 'AULEVORA 01 — STARTER';

export type Modality =
  | 'En vivo síncrono'
  | 'Híbrido interactivo'
  | 'A tu ritmo guiado'
  | 'Laboratorio intensivo';

export type PublicationStatus =
  | 'Publicado — Catálogo Inicial'
  | 'Próxima apertura'
  | 'En preparación académica';

export type WorkshopFormat =
  | 'Taller'
  | 'Seminario'
  | 'Masterclass'
  | 'Conferencia'
  | 'Evento online';

export type UserRole = 'SUPER_ADMIN' | 'INSTRUCTOR' | 'STUDENT';

export type PortalRoute = 'control' | 'admin' | 'faculty' | 'campus';

export type PageRoute =
  | 'inicio'
  | 'academia'
  | 'escuelas'
  | 'catalogo'
  | 'coleccion'
  | 'curso'
  | 'talleres'
  | 'freelab'
  | 'asistente'
  | 'inscripciones'
  | 'contacto'
  | 'acceso'
  | 'legal'
  | 'verificar'
  | 'not-found'
  | PortalRoute;

export interface School {
  id: SchoolId;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  editorialFocus: string;
  accentHex: string;
  accentLabel: string;
  imageUrl: string;
  imageAlt: string;
  competencies: string[];
  layoutVariant:
    | 'wide-left'
    | 'split-balanced'
    | 'editorial-right'
    | 'cinematic-full'
    | 'architectural-grid';
}

export interface CourseModule {
  code: string;
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  schoolId: SchoolId;
  category: string;
  level: CourseLevel;
  durationWeeks: number;
  durationLabel: string;
  totalHours: number;
  modality: Modality;
  publicationStatus: PublicationStatus;
  priceMxn?: number;
  priceLabel?: string;
  catalogStatus?: 'active' | 'archived';
  collectionCode?: string;
  summary: string;
  description: string;
  objectives: string[];
  prerequisites: string[];
  modules: CourseModule[];
  academicNotice: string;
}

export interface AdvancedPathway {
  id: string;
  code: string;
  title: string;
  schoolId: SchoolId;
  targetLevel: 'AULEVORA 02 — INTERMEDIATE' | 'AULEVORA 03 — SPECIALIZATION';
  summary: string;
  focusAreas: string[];
  statusLabel: 'Ruta futura — No disponible para inscripción';
}

export interface WorkshopEvent {
  id: string;
  code: string;
  title: string;
  format: WorkshopFormat;
  schoolId: SchoolId;
  scheduleLabel: string;
  durationLabel: string;
  modality: 'Online en vivo' | 'Híbrido' | 'Streaming interactivo';
  description: string;
  publicationStatus: 'Convocatoria por definir' | 'En preparación' | 'Pre-registro de interés';
  audienceNote: string;
}

export interface ModalityInfo {
  id: string;
  name: Modality;
  cadence: string;
  description: string;
  idealFor: string;
  features: string[];
}

export interface MethodologyStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export type EnrollmentStatus = 'recibida' | 'aprobada' | 'rechazada' | 'cancelada';

export interface EnrollmentRecord {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  programId: string;
  programTitle: string;
  schoolId: SchoolId;
  modality: Modality;
  motivation: string;
  status: EnrollmentStatus;
  reviewedBy?: string;
  reviewNote?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface WorkshopRegistrationRecord {
  id: string;
  userId: string;
  workshopId: string;
  workshopTitle: string;
  fullName: string;
  email: string;
  status: 'registrada' | 'cancelada';
  createdAt?: Date | null;
}

export interface ContactInquiryRecord {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  topic: ContactTopic;
  message: string;
  createdAt?: Date | null;
}

export type ContactTopic =
  | 'Admisiones y programas'
  | 'Alianzas institucionales'
  | 'Talleres y eventos'
  | 'NEXUS Free Lab'
  | 'Soporte general';

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'gemini' | 'demo';
  recommendedCourseIds?: string[];
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  status: 'active' | 'suspended';
  acceptedInviteId?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface RbacSessionInfo {
  uid: string;
  email: string;
  emailVerified?: boolean;
  displayName: string;
  role: UserRole;
  roleSource?: 'server_owner_policy' | 'firestore_profile' | 'default_student';
  firestoreProfileRole?: string | null;
  firestoreProfileSynced?: boolean;
  customClaimsDetected?: boolean;
  tokenIssuedAt?: string | null;
  status: 'active' | 'suspended';
  defaultPortal: PortalRoute;
  allowedPortals: PortalRoute[];
  verifiedAt: string;
  ownerProtected: boolean;
}

export interface InstructorAssignmentRecord {
  id: string;
  instructorUid: string;
  instructorName: string;
  instructorEmail: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  schoolId: SchoolId;
  status: 'active' | 'revoked';
  assignedBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface InstructorInvitationRecord {
  id: string;
  email: string;
  fullName: string;
  specialty: string;
  status: 'pending' | 'accepted' | 'revoked';
  invitedBy: string;
  acceptedByUid?: string;
  notes?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CourseAuthorizationRecord {
  id: string;
  studentUid: string;
  studentName: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  schoolId: SchoolId;
  status: 'active' | 'revoked';
  source: 'enrollment' | 'direct' | 'manual_sale';
  grantedBy: string;
  enrollmentId?: string;
  salesRequestId?: string;
  paymentReference?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type FacultyResourceType =
  | 'Guía de sesión'
  | 'Ejercicio práctico'
  | 'Aviso académico';

export interface FacultyResourceRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  instructorUid: string;
  instructorName: string;
  title: string;
  summary: string;
  resourceType: FacultyResourceType;
  resourceUrl?: string;
  pinned?: boolean;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CourseLessonRecord {
  id: string;
  courseId: string;
  moduleCode: string;
  moduleTitle: string;
  title: string;
  content: string;
  orderIndex: number;
  durationMinutes: number;
  status: 'draft' | 'published';
  instructorUid: string;
  instructorName: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type AssessmentType = 'Quiz' | 'Proyecto práctico' | 'Entrega final' | 'Rúbrica';

export interface CourseAssessmentRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  assessmentType: AssessmentType;
  instructions: string;
  maxScore: number;
  dueDateLabel: string;
  status: 'draft' | 'published';
  instructorUid: string;
  instructorName: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type AttendanceStatus = 'asistio' | 'pendiente' | 'ausente';

export interface CourseGradeRecord {
  id: string;
  courseId: string;
  assessmentId: string;
  assessmentTitle: string;
  studentUid: string;
  studentName: string;
  score: number;
  maxScore: number;
  progressPercent: number;
  attendanceStatus: AttendanceStatus;
  feedback: string;
  gradedByUid: string;
  gradedByName: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type LiveSessionType = 'Clase regular' | 'Sesión LIVE' | 'Tutoría';
export type LiveSessionStatus = 'scheduled' | 'live' | 'completed' | 'cancelled';

export interface CourseLiveSessionRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  sessionType: LiveSessionType;
  scheduledDate: string;
  startTime: string;
  durationMinutes: number;
  meetingUrl?: string;
  recordingUrl?: string;
  notes?: string;
  status: LiveSessionStatus;
  instructorUid: string;
  instructorName: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface StudentFeedbackRecord {
  id: string;
  courseId: string;
  studentUid: string;
  studentName: string;
  message: string;
  instructorUid: string;
  instructorName: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CourseInstructorProfileRecord {
  courseId: string;
  instructorName: string;
  instructorTitle?: string;
  instructorBio?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CourseStudentSummary {
  studentUid: string;
  studentName: string;
  status: 'active' | 'revoked';
  source: string;
  authorizedAt?: string | null;
  progressPercent: number;
  completedModulesCount: number;
  totalModules: number;
  finalQuizScore: number | null;
  lastActivityAt?: string | null;
  feedback?: {
    message: string;
    instructorName: string;
    updatedAt?: string | null;
  } | null;
}

export interface ManagedCourseRecord {
  id: string;
  code: string;
  title: string;
  schoolId: SchoolId;
  level: string;
  durationLabel: string;
  totalHours: number;
  modality: Modality;
  publicationStatus: 'draft' | 'published' | 'archived';
  summary: string;
  description: string;
  createdBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface ManagedWorkshopRecord {
  id: string;
  code: string;
  title: string;
  format: WorkshopFormat;
  schoolId: SchoolId;
  scheduleLabel: string;
  durationLabel: string;
  modality: 'Online en vivo' | 'Híbrido' | 'Streaming interactivo';
  publicationStatus: 'draft' | 'published' | 'archived';
  description: string;
  createdBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type MembershipStatus = 'active' | 'paused' | 'cancelled';

export interface MembershipRecord {
  id: string;
  userId: string;
  studentName: string;
  planName: string;
  billingCycle: 'mensual' | 'trimestral' | 'anual';
  amountUsd: number;
  status: MembershipStatus;
  managedBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type PaymentStatus = 'pending' | 'confirmed' | 'refunded' | 'void';

export interface PaymentRecord {
  id: string;
  userId: string;
  studentName: string;
  concept: string;
  courseId?: string;
  amountUsd: number;
  currency: 'USD';
  paymentMethod: 'Transferencia' | 'Tarjeta' | 'Beca / Exención' | 'Otro';
  referenceCode: string;
  status: PaymentStatus;
  recordedBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CertificateRecord {
  id: string;
  userId: string;
  studentName: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  schoolId: SchoolId;
  verificationCode: string;
  status: 'issued' | 'revoked';
  issuedBy: string;
  issuedAtIso?: string;
  modality?: string;
  quizScorePercent?: number;
  quizCorrectCount?: number;
  quizTotalQuestions?: number;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export type AuditActionType =
  | 'ROLE_UPDATED'
  | 'INSTRUCTOR_INVITED'
  | 'INSTRUCTOR_INVITE_REVOKED'
  | 'ENROLLMENT_APPROVED'
  | 'ENROLLMENT_REJECTED'
  | 'INSTRUCTOR_ASSIGNED'
  | 'INSTRUCTOR_REVOKED'
  | 'COURSE_AUTHORIZED'
  | 'COURSE_REVOKED'
  | 'COURSE_MANAGED'
  | 'WORKSHOP_MANAGED'
  | 'MEMBERSHIP_MANAGED'
  | 'PAYMENT_RECORDED'
  | 'CERTIFICATE_ISSUED'
  | 'SETTINGS_UPDATED'
  | 'LEGAL_DRAFT_SAVED'
  | 'LEGAL_PUBLISHED'
  | 'LEGAL_ENTITY_UPDATED'
  | 'PRIVACY_REQUEST_UPDATED'
  | 'PAYMENT_LINK_SAVED'
  | 'PAYMENT_LINK_DELETED'
  | 'TRANSFER_SETTINGS_UPDATED'
  | 'SALES_REQUEST_CREATED'
  | 'SALES_PAYMENT_UPDATED'
  | 'SALES_ACCESS_GRANTED'
  | 'SALES_ACCESS_REVOKED';

// =========================================================================
// AULEVORA MANUAL SALES, EXTERNAL PAYMENT LINKS & ACCESS WORKFLOW (MXN)
// =========================================================================

export type PaymentLinkStatus = 'active' | 'paused';

export interface PaymentLinkRecord {
  id: string;
  providerName: string;
  paymentUrl: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  priceMxn: number;
  acceptedMethods: string;
  status: PaymentLinkStatus;
  notes: string;
  updatedBy: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface TransferInstructionsRecord {
  enabled: boolean;
  beneficiaryLabel: string;
  bankName: string;
  clabeOrAccount: string;
  contactChannel: string;
  instructions: string;
  updatedBy: string;
  updatedAt?: Date | null;
}

export type SalesPaymentMethod =
  | 'Tarjeta (enlace externo)'
  | 'Transferencia bancaria'
  | 'Exención autorizada'
  | 'Otro';

export type SalesPaymentStatus =
  | 'pending'
  | 'in_review'
  | 'confirmed'
  | 'rejected'
  | 'refunded';

export type SalesAccessStatus =
  | 'solicitud_recibida'
  | 'pago_pendiente'
  | 'pago_en_revision'
  | 'pago_confirmado'
  | 'acceso_pendiente_cuenta'
  | 'acceso_concedido'
  | 'acceso_revocado'
  | 'reembolso_registrado';

export interface SalesRequestRecord {
  id: string;
  studentName: string;
  studentEmail: string;
  linkedStudentUid?: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  agreedPriceMxn: number;
  currency: 'MXN';
  paymentMethod: SalesPaymentMethod;
  paymentReference: string;
  paymentStatus: SalesPaymentStatus;
  accessStatus: SalesAccessStatus;
  exemptionAuthorized: boolean;
  notes: string;
  createdBy: string;
  reviewedBy?: string;
  reviewedAt?: Date | null;
  grantedBy?: string;
  grantedAt?: Date | null;
  revokedBy?: string;
  revokedAt?: Date | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface AuditLogRecord {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorRole: 'SUPER_ADMIN';
  action: AuditActionType;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt?: Date | null;
}

export interface PlatformSettingsRecord {
  id: string;
  admissionsOpen: boolean;
  facultyPublishingEnabled: boolean;
  governanceNotice: string;
  updatedBy: string;
  updatedAt?: Date | null;
}

// =========================================================================
// LEGAL & COMPLIANCE CENTER TYPES (MÉXICO — LFPDPPP / LFPC)
// =========================================================================

export type LegalDocSlug =
  | 'aviso-privacidad-integral'
  | 'aviso-privacidad-simplificado'
  | 'terminos-condiciones'
  | 'contratacion-educativa'
  | 'pagos-cancelaciones-reembolsos'
  | 'politica-cookies'
  | 'propiedad-intelectual'
  | 'uso-aceptable'
  | 'aviso-inteligencia-artificial'
  | 'certificados-constancias'
  | 'contacto-privacidad';

export type LegalDocStatus = 'draft' | 'in_review' | 'published';

export type LegalDocCategory =
  | 'Privacidad y Datos Personales'
  | 'Términos y Contratación'
  | 'Propiedad Intelectual y Uso'
  | 'IA, Constancias y Atención ARCO';

export interface LegalDocumentRecord {
  slug: LegalDocSlug;
  orderIndex: number;
  title: string;
  shortTitle: string;
  category: LegalDocCategory;
  status: LegalDocStatus;
  currentVersion: string;
  summary: string;
  content: string;
  changeSummary: string;
  requiresLegalReview: boolean;
  updatedBy: string;
  publishedBy?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
  publishedAt?: Date | null;
  isPersistedInFirestore?: boolean;
}

export interface LegalDocumentVersionRecord {
  id: string;
  docSlug: LegalDocSlug;
  version: string;
  status: LegalDocStatus;
  title: string;
  content: string;
  changeSummary: string;
  authorUid: string;
  authorEmail: string;
  createdAt?: Date | null;
}

export type TechProviderConnectionStatus = 'connected' | 'not_connected';

export interface TechProviderEntry {
  id: string;
  name: string;
  category: string;
  connectionStatus: TechProviderConnectionStatus;
  purpose: string;
  dataProcessed: string;
  notes: string;
}

export interface LegalEntityConfigRecord {
  id: string;
  entityName: string;
  commercialName: string;
  rfc: string;
  address: string;
  privacyEmail: string;
  supportEmail: string;
  phone: string;
  websiteUrl: string;
  dataOfficerName: string;
  jurisdiction: string;
  emailProviderStatus: TechProviderConnectionStatus;
  emailProviderName: string;
  paymentGatewayStatus: TechProviderConnectionStatus;
  paymentGatewayName: string;
  analyticsStatus: TechProviderConnectionStatus;
  analyticsName: string;
  hostingNotes: string;
  updatedBy: string;
  updatedAt?: Date | null;
}

export type ConsentContext =
  | 'access'
  | 'enrollment'
  | 'workshop'
  | 'contact'
  | 'checkout_preview';

export type AgeDeclaration = 'adult_18_plus' | 'minor_with_guardian';

export interface LegalConsentRecord {
  id: string;
  userId: string;
  userEmail: string;
  context: ConsentContext;
  termsAccepted: boolean;
  termsVersion: string;
  privacyNoticeAcknowledged: boolean;
  privacyVersion: string;
  educationContractAccepted: boolean;
  educationContractVersion: string;
  marketingOptIn: boolean;
  ageDeclaration: AgeDeclaration;
  guardianName?: string;
  guardianEmail?: string;
  createdAt?: Date | null;
}

export type PrivacyRequestType =
  | 'Acceso (ARCO)'
  | 'Rectificación (ARCO)'
  | 'Cancelación (ARCO)'
  | 'Oposición (ARCO)'
  | 'Revocación de consentimiento'
  | 'Limitación de uso o divulgación'
  | 'Consulta general de privacidad';

export type PrivacyRequestStatus = 'recibida' | 'en_revision' | 'atendida' | 'rechazada';

export interface PrivacyRequestRecord {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  requestType: PrivacyRequestType;
  details: string;
  status: PrivacyRequestStatus;
  responseNote?: string;
  handledBy?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

