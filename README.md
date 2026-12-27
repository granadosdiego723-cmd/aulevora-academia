# NEXUS ACADEMY

**Aprende. Desarrolla. Transforma.**

Plataforma EdTech multidisciplinaria con cinco escuelas, catálogo académico, Primera Colección Académica, admisiones, portales por rol y NEXUS AI Assistant.

> **Estado institucional:** los materiales de la Primera Colección están identificados como borradores académicos sujetos a revisión y aprobación institucional. NEXUS ACADEMY no debe afirmar RVOE ni acreditaciones oficiales que todavía no tenga.

## Stack

- React, TypeScript y Vite.
- Express + Node.js para rutas de servidor.
- Firebase Authentication y Cloud Firestore.
- Firestore Security Rules para el control de acceso de los clientes.
- Google GenAI SDK para NEXUS AI Assistant cuando se configure una clave válida.
- Render Web Service con Docker para la publicación.

## Requisitos

- Node.js 22 o superior.
- npm.
- Acceso al proyecto Firebase asociado, solo para probar autenticación y Firestore.

## Desarrollo local

```bash
npm ci --legacy-peer-deps
npm run dev
```

La aplicación inicia Express con Vite en modo middleware. El puerto predeterminado es 3000; puede sobrescribirse con `PORT`.

## Verificaciones

```bash
npm run lint
npm test
npm run build
```

El workflow de GitHub Actions ejecuta estas verificaciones y construye la imagen Docker de producción.

## Configuración

El archivo `firebase-applet-config.json` contiene la configuración pública del cliente Firebase, incluyendo el ID del proyecto y el ID de la base de datos nombrada. La API key de Firebase Web no es una credencial de administrador; la seguridad real depende de Authentication y Firestore Security Rules.

Variables de servidor:

| Variable | Uso |
|---|---|
| `PORT` | Puerto HTTP del servidor. |
| `NODE_ENV` | Usar `production` en despliegue. |
| `SUPER_ADMIN_EMAIL` | Correo autorizado para el portal propietario; el código también valida la identidad del propietario canónico. |
| `APP_URL` | URL pública usada por robots.txt y sitemap. |
| `GEMINI_API_KEY` | Opcional. Sin ella, NEXUS AI Assistant indica claramente que funciona en modo demostrativo. |

No subas archivos `.env`, claves privadas, tokens ni credenciales de servicio a GitHub.

## Firebase Starter Tier — modo gratuito

El proyecto Firebase conectado a Google AI Studio Starter Tier es administrado por Google y no permite crear cuentas de servicio ni modificar roles IAM.

Por ese motivo, el modo gratuito:
- utiliza el Firebase Client SDK con reglas que restringen los datos de progreso al estudiante propietario;
- guarda calificaciones de cuestionarios como autoevaluaciones personales editables;
- no trata esos puntajes como calificaciones oficiales ni como evidencia para certificados;
- mantiene deshabilitada la escritura de historial privilegiado `quizAttempts`;
- no utiliza credenciales Firebase Admin en Render.

Los puntajes del modo gratuito son datos de práctica editables por su propietario. Para resultados oficiales inmutables haría falta un servicio confiable separado o un proyecto estándar administrado, lo que podría generar costos y requiere autorización explícita.

### Publicación de reglas

Desplegar código a GitHub o Render **no publica automáticamente** las reglas de Firestore. Las reglas del archivo `firestore.rules` deben revisarse, probarse y publicarse para la base de datos nombrada que aparece en `firebase-applet-config.json`. Mantén sincronizada la versión del repositorio con la publicada en Firebase Console.

El archivo `storage.rules` niega todas las operaciones porque la aplicación no utiliza Firebase Storage para subidas en este momento.

## Render

El proyecto incluye:
- `Dockerfile` multi-stage.
- `render.yaml` con Web Service en el plan Free.
- Endpoint de salud `/api/health`.

El contenedor instala dependencias con `npm ci` y el `package-lock.json` versionado para reproducir la versión validada por CI.

El plan gratuito de Render se duerme tras períodos sin tráfico y puede tardar en reactivarse. Es adecuado para demos y pilotos pequeños, no para prometer disponibilidad inmediata permanente.

## Roles y portales

- `SUPER_ADMIN`: NEXUS CONTROL y NEXUS ADMIN.
- `INSTRUCTOR`: NEXUS FACULTY y cursos asignados.
- `STUDENT`: NEXUS CAMPUS y sus propios datos.

Los portales también deben estar protegidos en servidor y en Firestore Rules; ocultar botones en la interfaz no constituye control de acceso.

## Primera Colección

Los cinco cursos iniciales:
- `NX-AI-101` — Introducción a la Inteligencia Artificial desde Cero.
- `NX-ED-101` — Técnicas de Estudio y Aprendizaje Efectivo.
- `NX-DS-101` — Fundamentos del Diseño Gráfico desde Cero.
- `NX-MP-101` — Creación de Videos Digitales desde Cero.
- `NX-BI-103` — Marketing Digital para Principiantes.

Cada contenido debe conservar su estado editorial y sus referencias verificables durante la revisión académica.

## Antes de abrir un piloto

1. Confirmar que el build y los tests de GitHub Actions pasan.
2. Verificar que Render despliega el commit aprobado y responde en `/api/health`.
3. Publicar y probar las reglas de la base de datos correcta en Firebase Console.
4. Probar inicio de sesión, avance, autoevaluaciones y aislamiento entre dos cuentas de estudiante.
5. Verificar el acceso de un docente asignado y el de SUPER_ADMIN.
6. Comprobar que los documentos públicos no incluyen claves o material interno docente.
7. Confirmar que el asistente aparece como demostrativo mientras `GEMINI_API_KEY` no esté configurada.

No abras el piloto con usuarios reales hasta que las verificaciones de Firebase y producción estén completas.
