# Aulevora Academia Digital

**Aprende. Crea. Transforma.**

Plataforma educativa en línea con programas autogestivos, módulos interactivos, evaluaciones finales y constancias institucionales verificables.

## Requisitos

- Node.js 22
- npm
- Variables de entorno locales configuradas a partir de [`.env.example`](./.env.example)

## Desarrollo local

```bash
npm install
npm run dev
```

## Validación antes de publicar

```bash
npm run lint
npm run test:security
npm run build
```

El comando `lint` ejecuta TypeScript con `--noEmit`; `build` genera la aplicación optimizada con Vite.

## Producción

La plataforma se despliega en Render mediante Docker. El servidor Express sirve la SPA, sus rutas públicas de verificación de constancias, los endpoints protegidos y los archivos estáticos. Configura las variables secretas en el panel de Render; no guardes claves privadas ni cuentas de servicio en el repositorio.

Consulta `render.yaml`, `Dockerfile`, `firebase.json` y `firestore.rules` para la configuración de producción.

## Marca

Aulevora Academia Digital · Aprende. Crea. Transforma.
