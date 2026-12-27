# NEXUS ACADEMY — Configuración segura de Firebase Admin en Render

Este cambio hace que el navegador no pueda escribir resultados de cuestionarios ni el historial de intentos. El servidor realiza esas escrituras mediante una cuenta de servicio separada.

## 1. Crear una cuenta de servicio dedicada

1. Abre Google Cloud Console y selecciona el proyecto indicado por `projectId` en `firebase-applet-config.json`.
2. Ve a **IAM y administración → Cuentas de servicio**.
3. Crea una cuenta dedicada, por ejemplo `nexus-firestore-writer`.
4. Asígnale el rol **Cloud Datastore User** (`roles/datastore.user`). No uses tu cuenta personal.
5. Genera una clave JSON para esa cuenta y guárdala fuera del repositorio. No la compartas por chat ni la subas a GitHub.

## 2. Convertir la clave a Base64 en Windows

Abre PowerShell y ejecuta (ajusta la ruta al archivo JSON que descargaste):

```powershell
$path = "$HOME\Downloads\nexus-firestore-writer.json"
[Convert]::ToBase64String([IO.File]::ReadAllBytes($path)) | Set-Clipboard
```

El valor Base64 queda en el portapapeles. No lo pegues en GitHub ni en este chat.

## 3. Agregar el secreto en Render

1. Abre el servicio web de NEXUS ACADEMY en Render.
2. Entra en **Environment**.
3. Añade una variable:
   - **Key:** `FIREBASE_SERVICE_ACCOUNT_BASE64`
   - **Value:** pega el valor Base64 copiado desde PowerShell.
4. Guarda el cambio. No compartas una captura con el valor visible.

El backend también acepta `FIREBASE_SERVICE_ACCOUNT_JSON`, pero configura solo una de las dos variables.

## 4. Verificar tras desplegar

1. Comprueba que el deploy de Render finalizó correctamente.
2. Inicia sesión con una cuenta de estudiante de prueba.
3. Envía un cuestionario y confirma que la respuesta incluye `persistedToFirestore: true`.
4. Comprueba en Firestore que se creó `users/{uid}/quizAttempts/{attemptId}` y que `courseProgress/{courseCode}` contiene `serverScoreVersion: 1`.
5. Desde el cliente, intenta modificar `quizScores`, `progressPercent` o crear un documento de `quizAttempts`: debe rechazarse.
6. Confirma que el alumno aún puede marcar unidades/módulos y guardar su proyecto.

## 5. Reglas de Firestore

El archivo `firestore.rules` no se publica en Firebase por el hecho de actualizar GitHub o Render. Prueba las reglas en Firebase Emulator Suite y despliega a la base de datos indicada en `firebase.json` solo después de validar el flujo de estudiante, docente y SUPER_ADMIN.

## Seguridad y reversión

- Nunca guardes la clave JSON ni el Base64 en el repositorio, issues, commits o mensajes.
- Si se expone la clave, revócala en Google Cloud Console y genera una nueva.
- Para revertir la versión de aplicación puedes volver al deploy anterior de Render; conserva la rama hasta concluir la verificación.
