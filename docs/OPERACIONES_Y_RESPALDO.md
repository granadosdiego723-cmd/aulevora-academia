# NEXUS ACADEMY — Guía de Operaciones, Respaldo y Recuperación (Plan Gratuito)

> **Alcance económico:** Esta guía está diseñada estrictamente para operar dentro de **Firebase Starter Tier (Spark / gratuito)** y **Render Free Plan**, sin activar facturación en Google Cloud, sin Firebase Admin SDK de pago y sin servicios externos de pago obligatorios.

---

## 1. Estructura de Colecciones en Cloud Firestore

Base de datos configurada en `firebase-applet-config.json`:
* **Proyecto Firebase:** `elemental-fragment-2q7xb`
* **Database ID:** `ai-studio-3594c38e-5b11-4a5d-99fb-721756c9333e`

| Ruta en Firestore | Propósito | Acceso Lectura | Acceso Escritura |
| :--- | :--- | :--- | :--- |
| `users/{userId}` | Perfil de cuenta (`uid`, `displayName`, `email`, `role`, `status`) | Dueño o `SUPER_ADMIN` | Dueño (sin cambiar rol ni suplantar correo) / `SUPER_ADMIN` (roles `STUDENT`/`INSTRUCTOR`) |
| `users/{userId}/authorizedCourses/{courseId}` | Cursos del catálogo inicial autorizados al estudiante | Dueño o `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `users/{userId}/courseProgress/{courseCode}` | **Progreso persistente del estudiante** en los 5 cursos (`NX-AI-101`…`NX-BI-103`): `completedUnits`, `visitedUnits`, `completedModules`, `quizScores`, `lastArea`, `lastSubtopicIndex`, `readingMode`, `projectNotes`, `projectSubmissionUrl`, `progressPercent`, `createdAt`, `updatedAt` | Dueño o `SUPER_ADMIN` | Dueño verificado (validación estricta por lista blanca en `firestore.rules`, sin alterar campos inmutables) |
| `users/{userId}/quizAttempts/{attemptId}` | Historial inmutable de intentos formativos *(desactivado por defecto mediante `ENABLE_QUIZ_ATTEMPTS_HISTORY=false` hasta habilitarse formalmente)* | Dueño o `SUPER_ADMIN` | Inmutable (`allow update, delete: if false`) |
| `courses/{courseId}/authorizations/{studentUid}` | Lista de estudiantes autorizados por curso (sin PII privada) | Dueño, docente asignado o `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `courses/{courseId}/lessons/{lessonId}` | Lecciones creadas por docentes en `NEXUS FACULTY` | Estudiante autorizado (solo `published`), docente asignado o `SUPER_ADMIN` | Docente asignado o `SUPER_ADMIN` |
| `courses/{courseId}/assessments/{assessmentId}` | Evaluaciones creadas por docentes | Estudiante autorizado (`published`), docente asignado o `SUPER_ADMIN` | Docente asignado o `SUPER_ADMIN` |
| `courses/{courseId}/grades/{gradeId}` | **Calificaciones oficiales** asignadas por docentes | Solo estudiante dueño, docente asignado o `SUPER_ADMIN` | Solo docente asignado o `SUPER_ADMIN` (nunca estudiantes) |
| `courses/{courseId}/resources/{resourceId}` | Recursos docentes | Estudiante autorizado, docente asignado o `SUPER_ADMIN` | Docente asignado o `SUPER_ADMIN` |
| `courses/{courseId}/liveSessions/{sessionId}` | Sesiones LIVE programadas | Estudiante autorizado, docente asignado o `SUPER_ADMIN` | Docente asignado o `SUPER_ADMIN` |
| `instructorAssignments/{uid}_{courseId}` | Asignación oficial de docentes a cursos | Docente dueño o `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `instructorInvitations/{inviteId}` | Invitaciones oficiales de `SUPER_ADMIN` para rol `INSTRUCTOR` | Correo invitado o `SUPER_ADMIN` | `SUPER_ADMIN` + aceptación atómica verificada con `getAfter` |
| `enrollments/{enrollmentId}` | Solicitudes de admisión | Dueño o `SUPER_ADMIN` | Creación por usuario verificado; aprobación solo `SUPER_ADMIN` |
| `workshopRegistrations/{registrationId}` | Registros a talleres | Dueño o `SUPER_ADMIN` | Creación por dueño; gestión por `SUPER_ADMIN` |
| `contactInquiries/{inquiryId}` | Consultas de contacto | Dueño o `SUPER_ADMIN` | Creación por dueño (`update/delete: false`) |
| `managedCourses/{courseId}` / `managedWorkshops/{id}` | Catálogo administrable desde `NEXUS ADMIN` | Autenticados (`published`) o `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `memberships` / `payments` / `certificates` | Registros financieros y certificados emitidos | Solo dueño o `SUPER_ADMIN` | Exclusivo `SUPER_ADMIN` |
| `legalDocuments/{slug}` (+ `/versions`) | Textos legales y sus versiones | Público **solo** `status == 'published'`; borradores y versiones solo `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `legalConsents` / `privacyRequests` | Aceptaciones legales y solicitudes ARCO | Solo dueño o `SUPER_ADMIN` | Creación por dueño (`legalConsents` inmutable) |
| `auditLogs` / `platformSettings` | Bitácora inmutable de gobernanza y ajustes | Solo `SUPER_ADMIN` | Solo `SUPER_ADMIN` (`auditLogs`: `update/delete: false`) |

---

## 2. Política Real de Respaldos (Sin Promesas Falsas)

* **Importante:** En Firebase Starter Tier (gratuito) **no existen copias de seguridad automáticas programadas** en Cloud Storage (la exportación nativa `gcloud firestore export` requiere facturación Blaze).
* **Solución gratuita disponible en NEXUS ACADEMY:**
  1. Inicia sesión como `SUPER_ADMIN` (`granadosdiego723@gmail.com`) y abre **NEXUS ADMIN → Respaldo (JSON)**.
  2. Haz clic en **Exportar respaldo** para descargar `nexus-academy-backup-YYYY-MM-DD.json`.
  3. El archivo **no incluye contraseñas, tokens ni secretos** e incorpora un **checksum SHA-256** para detectar alteraciones o archivos truncados.
  4. Guarda una copia en un almacenamiento privado seguro (por ejemplo, una carpeta privada en Google Drive con acceso restringido al titular).
  5. Antes de archivar el respaldo, súbelo en la misma pestaña al **Verificador de integridad (solo lectura)** para comprobar que es 100 % legible y que su SHA-256 coincide.
  6. **Contenido académico de los 5 cursos:** vive versionado en Git dentro de `docs/primera-coleccion/` (50 archivos Markdown + 5 JSON), respaldado automáticamente en el repositorio de GitHub.

---

## 3. Procedimiento Seguro de Recuperación y Rollback

### A. Volver a una versión anterior del código (Git / Render)
1. **Desde Render Dashboard (más rápido):** `nexus-academy` → pestaña **Deploys** → ubica el deploy estable anterior → clic en **Rollback to this deploy**.
2. **Desde Git (local):**
   * Existe el punto de restauración etiquetado `restore-pre-stabilization-0e52637`.
   * Para restaurar sin borrar historial: `git revert <commit_sha>` en `main` y subir a GitHub.

### B. Restaurar reglas de Firestore o Storage
1. Abre **Firebase Console** (`elemental-fragment-2q7xb`) → **Firestore Database → Reglas** (o **Storage → Reglas**).
2. En el panel izquierdo de **Historial de versiones**, selecciona la versión estable anterior y pulsa **Restaurar**.

### C. Recuperación de datos desde un archivo `nexus-academy-backup-*.json`
1. Verifica primero el archivo en **NEXUS ADMIN → Respaldo (JSON) → Verificador de integridad**.
2. **Nunca** borres colecciones completas ni reinicies la base de datos.
3. Restaura únicamente los registros faltantes o dañados de forma puntual mediante **Firebase Console → Firestore Database** (creando/editando el documento con el mismo `id` del JSON) o un script controlado y validado con revisión previa del administrador.

---

## 4. Lista de Verificación Manual en Firebase Console y Render

1. **Firebase Console → Firestore Rules:** pegar y publicar `firestore.rules` (habilita `courseProgress`, `visitedUnits`, `readingMode`, cierre de borradores legales y bloqueo de suplantación de correo).
2. **Firebase Console → Storage Rules:** pegar y publicar `storage.rules` (`allow read, write: if false;`).
3. **Firebase Console → Authentication → Settings → Authorized domains:** confirmar que `nexus-academy-ceik.onrender.com` esté agregado.
4. **Render Dashboard → Environment:**
   * `NODE_ENV=production`
   * `PORT=8080`
   * `SUPER_ADMIN_EMAIL=granadosdiego723@gmail.com`
   * `QUIZ_SIGNING_SECRET=<cadena aleatoria de 32+ caracteres>` *(recomendado)*
   * `GEMINI_API_KEY=<tu clave>` *(opcional; si falta, el asistente opera en modo demostrativo)*
   * *Nota del plan gratuito de Render:* el servicio se suspende tras ~15 minutos sin tráfico y tarda ~30–50 segundos en despertar en la primera solicitud. Un monitor externo no elimina los límites del plan gratuito.
