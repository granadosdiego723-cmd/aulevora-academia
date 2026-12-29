# AULEVORA — Academia Digital · Guía de Operaciones, Respaldo y Migración de Dominio

> **Alcance económico:** Esta guía está diseñada estrictamente para operar dentro de **Firebase Starter Tier (Spark / gratuito)** y **Render Free Plan**, sin activar facturación en Google Cloud ni servicios externos de pago obligatorios.

---

## 1. Estructura de Colecciones en Cloud Firestore

Base de datos configurada en `firebase-applet-config.json`:
* **Proyecto Firebase:** `elemental-fragment-2q7xb`
* **Database ID:** `ai-studio-3594c38e-5b11-4a5d-99fb-721756c9333e`

| Ruta en Firestore | Propósito | Acceso Lectura | Acceso Escritura |
| :--- | :--- | :--- | :--- |
| `users/{userId}` | Perfil de cuenta (`uid`, `displayName`, `email`, `role`, `status`) | Dueño o `SUPER_ADMIN` | Dueño (sin cambiar rol ni suplantar correo) / `SUPER_ADMIN` |
| `users/{userId}/authorizedCourses/{courseId}` | Programas `AU-*` autorizados tras pago real | Dueño o `SUPER_ADMIN` | Solo `SUPER_ADMIN` / servidor |
| `users/{userId}/courseProgress/{courseCode}` | Progreso persistente del estudiante en los 8 programas (`AU-AI-101`…`AU-AV-101`) | Dueño o `SUPER_ADMIN` | Dueño verificado (validación estricta en `firestore.rules`) |
| `paymentLinks/{linkId}` | Enlaces de pago individuales por curso y enlace general centralizado (`general_default`) | Solo `SUPER_ADMIN` | Solo `SUPER_ADMIN` |
| `paymentSettings/publicStore` | Configuración comercial pública (WhatsApp oficial, enlaces activos y enlace general activo) | Público | Solo `SUPER_ADMIN` |
| `enrollments` / `payments` / `auditLogs` | Solicitudes, pagos confirmados y bitácora inmutable | Dueño o `SUPER_ADMIN` | Según `firestore.rules` |

---

## 2. Política Real de Respaldos (Plan Gratuito)

* **Importante:** En Firebase Starter Tier (gratuito) no existen copias de seguridad automáticas programadas en Cloud Storage.
* **Respaldo disponible en AULEVORA:**
  1. Inicia sesión como `SUPER_ADMIN` y abre **ADMINISTRACIÓN → Respaldo (JSON)**.
  2. Exporta y archiva el archivo con verificación **SHA-256** en almacenamiento privado seguro.
  3. Comprueba su legibilidad con el verificador de integridad antes de archivarlo.

---

## 3. Migración del Servicio en Render y Dominio Autorizado en Firebase

1. **Render Dashboard → Service Settings → Name:**
   * Verifica la disponibilidad del nombre `aulevora-academia`.
   * Aplica el cambio de nombre en Render y copia la URL HTTPS exacta que Render asigne.
   * Comprueba que la nueva dirección responda `HTTP 200` en `/` y `/api/health`.
2. **Render Dashboard → Environment:**
   * Actualiza `APP_URL` con la URL HTTPS real y verificada asignada por Render (sin barra final).
   * Verifica `NODE_ENV=production`, `SUPER_ADMIN_EMAIL`, `WHATSAPP_NUMBER=522204698077` y `FIREBASE_SERVICE_ACCOUNT_JSON`.
3. **Firebase Console → Authentication → Settings → Authorized domains:**
   * Agrega el nuevo hostname exacto asignado por Render para que el inicio de sesión con Google funcione sin errores de dominio no autorizado.
   * Una vez confirmada la migración completa y verificado el tráfico en el nuevo dominio, retira el dominio antiguo de la lista si ya no está en uso.
4. **Google Search Console y Caché Social:**
   * Verifica la nueva propiedad en Search Console y envía `<tu-url-verificada>/sitemap.xml`.
   * Limpia la caché de Open Graph en Facebook Sharing Debugger / LinkedIn Post Inspector para mostrar `/aulevora-og-v2.jpg`.

