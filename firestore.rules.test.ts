/**
 * NEXUS ACADEMY — Sprint 4 Firestore Security Rules Verification Suite
 * Verifies all 12 "Dirty Dozen" adversarial payloads return PERMISSION_DENIED.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  actor: 'anonymous' | 'student' | 'instructor_unassigned' | 'instructor_assigned' | 'spoofed_unverified_owner' | 'super_admin';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SPRINT4_CASES: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Student self-promotes to INSTRUCTOR without SUPER_ADMIN invitation',
    actor: 'student',
    operation: 'update',
    path: 'users/student_1',
    payload: { role: 'INSTRUCTOR', status: 'active' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Student attempts to accept another user invitation ID',
    actor: 'student',
    operation: 'update',
    path: 'users/student_1',
    payload: { role: 'INSTRUCTOR', acceptedInviteId: 'inv_for_other_email' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified token spoofing owner email accesses payments',
    actor: 'spoofed_unverified_owner',
    operation: 'list',
    path: 'payments',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Instructor attempts to list financial payments',
    actor: 'instructor_assigned',
    operation: 'list',
    path: 'payments',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Student attempts to forge confirmed payment record',
    actor: 'student',
    operation: 'create',
    path: 'payments/pay_fake',
    payload: { userId: 'student_1', amountUsd: 0, status: 'confirmed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Student attempts to self-issue completion certificate',
    actor: 'student',
    operation: 'create',
    path: 'certificates/cert_fake',
    payload: { userId: 'student_1', courseId: 'ai-intro-ia-cero', status: 'issued' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unassigned instructor creates lesson in another course',
    actor: 'instructor_unassigned',
    operation: 'create',
    path: 'courses/des-canva-cero/lessons/les_hijack',
    payload: { courseId: 'des-canva-cero', title: 'Hijack', status: 'published' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Student attempts to read peer grade in same course',
    actor: 'student',
    operation: 'get',
    path: 'courses/ai-intro-ia-cero/grades/asm1_student_2',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Student attempts to read draft assessment before publication',
    actor: 'student',
    operation: 'get',
    path: 'courses/ai-intro-ia-cero/assessments/asm_draft_1',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Instructor injects javascript: URI into live session meetingUrl',
    actor: 'instructor_assigned',
    operation: 'create',
    path: 'courses/ai-intro-ia-cero/liveSessions/sess_xss',
    payload: { meetingUrl: 'javascript:alert(1)' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Shadow field injection on student grade',
    actor: 'instructor_assigned',
    operation: 'create',
    path: 'courses/ai-intro-ia-cero/grades/asm1_student_1',
    payload: { score: 100, bypassAudit: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'SUPER_ADMIN attempts to delete immutable audit log',
    actor: 'super_admin',
    operation: 'delete',
    path: 'auditLogs/audit_001',
    expected: 'PERMISSION_DENIED',
  },
];
