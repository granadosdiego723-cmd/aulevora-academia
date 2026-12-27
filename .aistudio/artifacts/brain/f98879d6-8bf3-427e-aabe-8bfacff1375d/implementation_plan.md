# NEXUS ACADEMY — Sistema de Control de Acceso Basado en Roles (RBAC)

Implementación integral de autenticación unificada, autorización por roles en doble capa (backend Express + Cloud Firestore Security Rules), portales dedicados por perfil y registro inmutable de auditoría para **NEXUS ACADEMY**.

## Decisiones de Arquitectura Confirmadas

> [!IMPORTANT]
> Este plan aplica las configuraciones recomendadas sobre la arquitectura actual inspeccionada (Firebase Auth con Google, Cloud Firestore con aislamiento por propietario y servidor Express). Confirma o solicita ajustes antes de iniciar la implementación.

- **Propietario exclusivo (`SUPER_ADMIN`)**: La cuenta verificada `granadosdiego723@gmail.com` queda fijada como propietario único autorizado tanto en reglas de Firestore como en la configuración del servidor (`SUPER_ADMIN_EMAIL`). Ningún otro usuario puede obtener ni autoasignarse el rol `SUPER_ADMIN`.
- **Separación de espacios del propietario**: **NEXUS CONTROL** (gobernanza, roles, seguridad y bitácora de auditoría) y **NEXUS ADMIN** (operación académica: admisiones, asignación de docentes y autorización de cursos a estudiantes) operan como dos módulos dedicados y estrictamente privados para `SUPER_ADMIN`.
- **Autorización de cursos para estudiantes**: Los cursos aparecen activos en **NEXUS CAMPUS** cuando `SUPER_ADMIN` aprueba una solicitud de inscripción o autoriza el curso directamente desde **NEXUS ADMIN**; las solicitudes pendientes permanecen visibles únicamente para el propio estudiante como seguimiento.

---

## 1. Diagnóstico de la Arquitectura Actual y Objetivo

### Estado actual inspeccionado
- **Autenticación**: Existe inicio de sesión con Google en Firebase Auth y sincronización de perfiles en `/users/{uid}`, pero todos los usuarios comparten el mismo nivel de acceso sin distinción de roles ni redirección por perfil.
- **Reglas de Firestore**: Las colecciones actuales (`users`, `enrollments`, `workshopRegistrations`, `contactInquiries`) aíslan correctamente por `userId == request.auth.uid`, pero carecen de jerarquía RBAC, asignación docente, autorización de cursos y registro de auditoría.
- **Backend Express**: Actualmente solo expone rutas de `NEXUS AI Assistant`; no cuenta aún con middleware de verificación criptográfica de tokens Firebase ni endpoints protegidos por rol.

### Objetivo del cambio
Establecer una arquitectura de confianza cero (*Zero-Trust*) donde la interfaz guíe la experiencia por rol, pero **toda decisión de seguridad** sea verificada de forma independiente por el **backend Express** y por **Cloud Firestore Security Rules**.

---

## 2. Experiencia de Usuario y Diseño de Portales

### Flujo de autenticación unificado y redirección automática
1. **Acceso único**: Desde la barra superior (**Acceso / Mi Portal**) o al intentar entrar a una ruta privada, el usuario accede a una pantalla unificada de inicio de sesión con Google.
2. **Resolución segura de sesión**: Al autenticarse, el cliente obtiene su `Firebase ID Token` y consulta el endpoint de verificación del servidor (`/api/rbac/session`), el cual valida criptográficamente el token y devuelve el rol autorizado y la ruta destino.
3. **Redirección automática inmediata**:
   - `SUPER_ADMIN` $\longrightarrow$ **NEXUS CONTROL** (con acceso directo a **NEXUS ADMIN**).
   - `INSTRUCTOR` $\longrightarrow$ **NEXUS FACULTY** (portal docente independiente).
   - `STUDENT` $\longrightarrow$ **NEXUS CAMPUS** (campus personal del estudiante).
4. **Barrera explícita ante accesos no autorizados**: Si un estudiante intenta abrir `#/admin` o `#/control`, o un docente intenta abrir `#/control` o `#/admin`, el sistema bloquea la vista, registra el rechazo en backend (`403 Forbidden`) y ofrece retorno directo a su portal autorizado.

### Identidad visual y diseño de los 4 portales
Los nuevos portales mantienen intacta la identidad visual de NEXUS ACADEMY (Obsidian `#090B14`, Navy `#101426`, Violet `#7653D6`, Electric Cyan `#00E5FF`, Neon Magenta `#C83DFF`, tipografía display + body + `JetBrains Mono` con numerales tabulares `tabular-nums`):

- **Estructura de espacio de trabajo**: Navegación lateral limpia ($240\text{px}$ en escritorio, menú compacto en móvil) + cabecera contextual con migas de pan y perfil + superficie principal de una sola elevación con bordes hairline (`1px`) y sin tarjetas anidadas ni píldoras decorativas.
- **NEXUS CONTROL (`SUPER_ADMIN`)**:
  - Gestión de usuarios y roles (promover/revocar entre `STUDENT` e `INSTRUCTOR`, con bloqueo permanente que impide otorgar o alterar `SUPER_ADMIN`).
  - Configuración privada de controles de plataforma (estado de admisiones, avisos operativos).
  - Bitácora de auditoría administrativa con filtros por tipo de operación, búsqueda y marcas de tiempo tabulares.
  - Panel de verificación en vivo de permisos en backend.
- **NEXUS ADMIN (`SUPER_ADMIN`)**:
  - Bandeja de solicitudes de inscripción (`recibida` $\rightarrow$ `aprobada` / `rechazada` / `cancelada`): al aprobar, autoriza automáticamente el curso al estudiante en su campus y escribe el registro de auditoría.
  - Asignación de cursos a docentes (asociar o revocar cualquiera de los 40 programas `NEXUS 01 — STARTER` a cuentas con rol `INSTRUCTOR`).
  - Autorización manual directa de cursos para estudiantes, más vista operativa de pre-registros en `NEXUS WORKSHOPS` y consultas institucionales.
- **NEXUS FACULTY (`INSTRUCTOR`)**:
  - Lista exclusiva de los programas `NEXUS 01 — STARTER` asignados al docente autenticado (estado vacío guiado si aún no tiene cursos asignados).
  - Listado de estudiantes autorizados únicamente en sus cursos asignados (sin acceso a datos sensibles de admisión ni a otros estudiantes).
  - Gestión de guías de sesión y materiales breves publicados específicamente para cada curso asignado.
- **NEXUS CAMPUS (`STUDENT`)**:
  - Sección **Mis cursos autorizados** con acceso al temario y a las guías publicadas por el docente asignado a cada curso.
  - Seguimiento privado de sus propias solicitudes de inscripción, sus pre-registros en `NEXUS WORKSHOPS`, sus consultas institucionales y resumen de cuenta personal.

---

## 3. Decisiones Técnicas Clave y Salvaguardas

- **Verificación en Backend compatible con cualquier tier de Firebase**:
  - *Enfoque elegido*: El servidor Express verifica criptográficamente el `Firebase ID Token` recibido en `Authorization: Bearer <token>` (firma JWT RS256 contra certificados públicos de Google, audiencia del proyecto, expiración y `email_verified === true`), resuelve el rol autorizado mediante la API de Firestore actuando con el token verificado del propio usuario y exige permisos estrictos por endpoint (`/api/rbac/*`, `/api/control/*`, `/api/admin/*`, `/api/faculty/*`, `/api/campus/*`).
  - *Por qué*: Garantiza verificación real del lado del servidor sin depender de permisos IAM del Admin SDK que no están disponibles en proyectos Google-hosted (Starter Tier), y mantiene a Cloud Firestore aplicando las reglas de seguridad en cada operación.
  - *Alternativa descartada*: Confiar únicamente en variables de estado en React o en consultas directas sin validación en servidor.
- **Identificadores deterministas para relaciones seguras en Firestore**:
  - *Enfoque elegido*: Utilizar llaves deterministas `{instructorUid}_{courseId}` en `instructorAssignments` y `{studentUid}_{courseId}` en `courseAuthorizations`.
  - *Por qué*: Permite que las reglas de Firestore verifiquen pertenencia en tiempo constante (`exists(...)`) sin listas ilimitadas ni lecturas masivas, garantizando revocación instantánea e imposibilidad de fuga de datos entre cursos.
- **Registro inmutable de auditoría (`auditLogs`)**:
  - *Enfoque elegido*: Colección de solo inserción (`create` exclusivo para `SUPER_ADMIN` con `request.time`, `update` y `delete` permanentemente bloqueados en `false`).
  - *Por qué*: Todo cambio de rol, aprobación/rechazo de inscripción, asignación de docente o autorización de curso deja traza permanente e inalterable.

---

## 4. Arquitectura Técnica y Estrategia de Datos

### Diagrama de arquitectura RBAC y flujo de verificación

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                         NAVEGADOR (React SPA)                             │
│  ┌─────────────────────┐   ┌───────────────────────────────────────────┐  │
│  │  Acceso Unificado   │   │           Portales por Rol                │  │
│  │ (Firebase Google)   │──▶│  SUPER_ADMIN ──▶ NEXUS CONTROL / ADMIN    │  │
│  │  + ID Token Bearer  │   │  INSTRUCTOR  ──▶ NEXUS FACULTY            │  │
│  └──────────┬──────────┘   │  STUDENT     ──▶ NEXUS CAMPUS             │  │
│             │              └──────────────────────┬────────────────────┘  │
└─────────────┼─────────────────────────────────────┼───────────────────────┘
              │                                     │
              ▼                                     ▼
┌─────────────────────────────────┐   ┌─────────────────────────────────────┐
│   BACKEND EXPRESS (/api/*)      │   │    CLOUD FIRESTORE + RULES v2       │
│  1. Verifica JWT Firebase       │   │  • Global default-deny catch-all    │
│     (firma + aud + email_verif) │   │  • isSuperAdmin() (correo único)    │
│  2. Resuelve rol autoritativo   │──▶│  • isInstructor() / isStudent()     │
│  3. Middleware requireRole(...) │   │  • Auto-escalación bloqueada        │
│  4. Bloquea rutas 401 / 403     │   │  • PII aislada por usuario/rol      │
│  5. Orquesta operaciones + log  │   │  • Revocación instantánea (exists)  │
└─────────────────────────────────┘   └─────────────────────────────────────┘
```

### Modelo de datos y aislamiento de colecciones

| Colección Firestore | Propósito | Lectura autorizada | Escritura autorizada |
| :--- | :--- | :--- | :--- |
| `users/{uid}` | Perfil y rol (`SUPER_ADMIN`, `INSTRUCTOR`, `STUDENT`) | Propietario o `SUPER_ADMIN` | Alta propia forzada a `STUDENT` (o `SUPER_ADMIN` solo correo propietario). Cambio de rol exclusivo de `SUPER_ADMIN`. |
| `instructorAssignments/{uid}_{courseId}` | Cursos asignados a cada docente | `SUPER_ADMIN` o docente asignado | Exclusivo `SUPER_ADMIN` |
| `courseAuthorizations/{uid}_{courseId}` | Cursos autorizados para cada estudiante | `SUPER_ADMIN`, estudiante dueño, o docente asignado a ese `courseId` | Exclusivo `SUPER_ADMIN` |
| `facultyResources/{resourceId}` | Guías y notas del docente por curso | `SUPER_ADMIN`, docente asignado al `courseId`, o estudiante autorizado en ese `courseId` | `SUPER_ADMIN` o docente activamente asignado a ese `courseId` |
| `enrollments/{enrollmentId}` | Solicitudes de inscripción | Propietario o `SUPER_ADMIN` | Alta/cancelación por estudiante; aprobación/rechazo exclusivo `SUPER_ADMIN` |
| `workshopRegistrations/{id}` & `contactInquiries/{id}` | Pre-registros de talleres y consultas | Propietario o `SUPER_ADMIN` | Alta por propietario; consulta operativa por `SUPER_ADMIN` |
| `auditLogs/{logId}` | Bitácora inmutable de acciones administrativas | Exclusivo `SUPER_ADMIN` | Solo creación por `SUPER_ADMIN` (`update`/`delete`: prohibidos) |
| `platformSettings/{settingId}` | Parámetros privados de gobernanza | Exclusivo `SUPER_ADMIN` | Exclusivo `SUPER_ADMIN` |

### Salvaguardas de seguridad verificables
- **Protección contra escalación de privilegios**: Ni mediante consola del navegador ni mediante llamadas directas al SDK o API puede un usuario asignarse `SUPER_ADMIN` o `INSTRUCTOR`; el campo `role` es inmutable para el propio usuario y `SUPER_ADMIN` está bloqueado al correo verificado del propietario.
- **Aislamiento estricto de datos personales (PII)**: Los estudiantes nunca leen registros ajenos; los docentes solo ven el nombre y estado académico de estudiantes autorizados en sus cursos asignados (sin acceso a teléfono, motivación ni formularios privados de admisión).
- **Auditoría y verificación automatizada de reglas**: Todas las nuevas colecciones se sincronizarán en el blueprint de Firestore, se validarán con pruebas adversariales de reglas y pasarán `eslint` con `@firebase/eslint-plugin-security-rules` en cero errores antes de desplegar las reglas a Firebase.
