# Guía de Publicación y Dominio — NEXUS ACADEMY (Google Cloud Run)

Esta guía te permite publicar **NEXUS ACADEMY** (frontend + API Express + asistente Gemini + **Primera Colección Académica**) en **Google Cloud Run** dentro de tu mismo proyecto de Firebase (`elemental-fragment-2q7xb`), primero con una **URL pública HTTPS gratuita (`*.run.app`)** y luego conectando tu **dominio propio** cuando lo compres.

---

## 1. Archivos listos en el proyecto

* `Dockerfile` — Imagen multi-etapa (`node:22-alpine`), usuario no-root (`node`), `HEALTHCHECK` en `/api/health`, puerto dinámico `8080` y copia automática de `dist/` y `docs/primera-coleccion/`.
* `.dockerignore` — Excluye `.env`, secretos y archivos locales para que nunca entren al contenedor.
* `server.ts` — Configurado con escucha en `0.0.0.0:${PORT}`, apagado ordenado (`SIGTERM`/`SIGINT`) y servicio de estáticos + API en producción (`NODE_ENV=production`).

---

## 2. Publicar ya con URL pública HTTPS gratuita (`*.run.app`)

No necesitas instalar Docker en tu computadora: **Cloud Build** construye el `Dockerfile` directamente en la nube de Google.

### Opción A — Desde tu computadora con Google Cloud CLI (más rápida)

1. Instala **Google Cloud CLI** para Windows: https://cloud.google.com/sdk/docs/install
2. Abre PowerShell en `C:\Users\diego\antigravity\NEXUS-ACADEMY` y ejecuta:

```powershell
gcloud auth login
gcloud config set project elemental-fragment-2q7xb
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```

3. Despliega el servicio en Cloud Run:

```powershell
gcloud run deploy nexus-academy `
  --source . `
  --region us-central1 `
  --allow-unauthenticated `
  --port 8080 `
  --set-env-vars "NODE_ENV=production,SUPER_ADMIN_EMAIL=granadosdiego723@gmail.com"
```

> **Si quieres activar el asistente NEXUS AI con Gemini en producción**, agrega tu clave como variable de entorno o secreto (sin guardarla en el código):
> ```powershell
> gcloud run services update nexus-academy `
>   --region us-central1 `
>   --set-env-vars "GEMINI_API_KEY=TU_CLAVE_REAL_DE_GEMINI"
> ```
> *(Si omites `GEMINI_API_KEY`, el asistente funcionará automáticamente en modo demostrativo sin errores).*

4. Al terminar (~2 minutos), Cloud Run te entregará tu **URL pública HTTPS gratuita**, con un formato similar a:
   `https://nexus-academy-xxxxxxxxxx-uc.a.run.app`

### Opción B — Sin instalar nada (vía GitHub + Consola web de Google Cloud)

1. Sube este proyecto a un repositorio privado o público en GitHub (`.gitignore` ya protege `.env`).
2. Entra a **Google Cloud Console → Cloud Run → Create Service** en el proyecto `elemental-fragment-2q7xb`.
3. Selecciona **Continuously deploy from a repository (GitHub)**, elige tu repositorio y selecciona **Dockerfile** como método de compilación.
4. En **Authentication**, marca **Allow unauthenticated invocations**.
5. En **Variables & Secrets**, agrega `NODE_ENV=production`, `SUPER_ADMIN_EMAIL=granadosdiego723@gmail.com` y (opcional) `GEMINI_API_KEY`.
6. Haz clic en **Create**. Obtendrás tu URL `https://nexus-academy-....run.app`.

---

## 3. Paso obligatorio para que funcione el acceso con Google (Firebase Auth)

Cada vez que publiques en un nuevo dominio (primero el `*.run.app` y después tu dominio propio):

1. Abre **Firebase Console** → proyecto **`elemental-fragment-2q7xb`**.
2. Ve a **Authentication → Settings → Authorized domains**.
3. Haz clic en **Add domain** y agrega el hostname de Cloud Run (por ejemplo `nexus-academy-xxxxxxxxxx-uc.a.run.app`, sin `https://`).
4. Guarda los cambios. Desde ese momento el inicio de sesión con Google funcionará en `NEXUS CONTROL`, `NEXUS ADMIN`, `NEXUS FACULTY` y `NEXUS CAMPUS`.

---

## 4. Cómo conectar tu dominio propio cuando lo compres

Cuando compres un dominio (por ejemplo `nexusacademy.mx`, `nexusacademy.com` o `nexusacademy.org` en registradores como Cloudflare Registrar, Porkbun, Namecheap o GoDaddy):

1. En **Google Cloud Console → Cloud Run → Domain Mappings** (o con CLI):
   ```powershell
   gcloud beta run domain-mappings create `
     --service nexus-academy `
     --domain tudominio.com `
     --region us-central1
   ```
   *(Repite también para `www.tudominio.com` si deseas ambos).*
2. Cloud Run te pedirá verificar la propiedad del dominio (un registro `TXT` en tu proveedor de DNS) y luego te mostrará los registros **DNS** exactos a crear:
   * Para el dominio raíz (`tudominio.com`): registros **`A`** y **`AAAA`** provistos por Google Cloud.
   * Para `www.tudominio.com`: un registro **`CNAME`** apuntando a `ghs.googlehosted.com.`.
3. Espera la propagación DNS (usualmente 15–60 minutos): **Cloud Run emite y renueva el certificado SSL/HTTPS automáticamente y sin costo**.
4. Agrega `tudominio.com` y `www.tudominio.com` en **Firebase Console → Authentication → Settings → Authorized domains**.
5. Actualiza el campo `websiteUrl` en **NEXUS CONTROL → Módulo Legal** para que los avisos legales muestren tu dominio definitivo.

---

## 5. Verificación rápida post-despliegue

Una vez publicada tu URL (ej. `https://TU-URL`), comprueba:
* `https://TU-URL/api/health` → debe responder `{"ok":true}`.
* `https://TU-URL/#/coleccion` → debe mostrar los 5 cursos completos de la Primera Colección Académica sin iniciar sesión.
* `https://TU-URL/#/acceso` → debe permitir iniciar sesión con Google tras agregar el dominio en Firebase Auth.
