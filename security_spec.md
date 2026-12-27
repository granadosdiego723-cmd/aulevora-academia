# NEXUS ACADEMY — Sprint 4 Security Specification (LMS, Finance & RBAC)

## 1. Core Security Invariants
1. **Exclusive SUPER_ADMIN Owner**: Only `request.auth.token.email == 'granadosdiego723@gmail.com'` with `request.auth.token.email_verified == true` holds `SUPER_ADMIN`.
2. **Zero Self-Promotion to Instructor**: A user can NEVER self-assign `role: 'INSTRUCTOR'` by updating `users/{uid}` unless an atomic batch simultaneously consumes a `pending` `instructorInvitations/{acceptedInviteId}` created by `SUPER_ADMIN` whose `email` matches `request.auth.token.email` (`getAfter(...).data.status == 'accepted'`).
3. **Strict Financial & PII Isolation**: `payments`, `memberships`, `certificates`, `enrollments`, `workshopRegistrations`, and `contactInquiries` are readable ONLY by `SUPER_ADMIN` or their exact `userId == request.auth.uid`. Instructors have ZERO read/write access to financial records or student PII.
4. **Course-Scoped Faculty Isolation**: Instructors can read/write `lessons`, `resources`, `assessments`, `grades`, and `liveSessions` ONLY under `/courses/{courseId}` where `instructorAssignments/{uid}_{courseId}` exists with `status == 'active'`.
5. **Student Grade & Draft Isolation**: Students can read `lessons` and `assessments` ONLY for courses where `users/{uid}/authorizedCourses/{courseId}` is `active` AND `status == 'published'`. Students can read `grades` ONLY where `existing().studentUid == request.auth.uid`.
6. **Immutable Audit Trail**: `auditLogs` is append-only (`SUPER_ADMIN` create/read, zero update/delete).
7. **Portal Preview Non-Impersonation**: `PORTAL PREVIEW` in `NEXUS CONTROL` is strictly read-only UI inspection for `SUPER_ADMIN` and never mutates data, switches credentials, or weakens rules.

## 2. The "Dirty Dozen" Adversarial Payloads (Sprint 4)
1. **Direct Self-Promotion to INSTRUCTOR** without a valid invitation (`users/{uid}` update with `role: 'INSTRUCTOR'`).
2. **Forged Invitation Acceptance** (`users/{uid}` update referencing a non-existent or another email's `acceptedInviteId`).
3. **Unverified Email Spoofing SUPER_ADMIN** (`email: 'granadosdiego723@gmail.com'`, `email_verified: false`).
4. **Instructor Reading Financial Payments** (`list` or `get` on `/payments`).
5. **Student Creating Fake Payment Confirmation** (`create` on `/payments` with `status: 'confirmed'`).
6. **Student Forging Completion Certificate** (`create` on `/certificates`).
7. **Instructor Writing Lesson in Unassigned Course** (`create` on `/courses/des-canva-cero/lessons/...` without active assignment).
8. **Student Reading Another Student's Grade** (`get` or `list` on `/courses/{courseId}/grades` where `studentUid != request.auth.uid`).
9. **Student Reading Draft Assessment** (`get` on `/courses/{courseId}/assessments/{id}` where `status == 'draft'`).
10. **Unsafe `javascript:` Meeting URL Injection** (`create` on `/courses/{courseId}/liveSessions` with `meetingUrl: 'javascript:alert(1)'`).
11. **Shadow Field Injection on Payments/Grades** (adding ghost field `bypassAudit: true`).
12. **Audit Log Tampering / Deletion** (`update` or `delete` on `/auditLogs/{logId}` even by `SUPER_ADMIN`).
