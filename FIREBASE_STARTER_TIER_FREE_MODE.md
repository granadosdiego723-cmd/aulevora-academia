# NEXUS ACADEMY — Firebase Starter Tier (modo gratuito)

Este repositorio mantiene la integración con el proyecto administrado por Google AI Studio Starter Tier. No requiere vincular una cuenta de facturación ni crear cuentas de servicio.

## Capacidades del modo gratuito

- Firebase Authentication valida la identidad de los usuarios.
- El servidor puede verificar el ID token del usuario.
- Firestore se utiliza mediante Firebase Client SDK y las reglas de seguridad.
- Cada estudiante puede guardar su propio avance y resultados de autoevaluación dentro de su documento.
- Los resultados de autoevaluación son editables por el estudiante y no representan calificaciones oficiales.
- La colección `quizAttempts` no acepta escrituras del cliente.
- Los documentos docentes con claves de respuesta permanecen restringidos a los roles autorizados en el backend.

## Límite de confianza

En Starter Tier, Google administra IAM y no permite crear cuentas de servicio ni modificar roles de IAM. Por eso, no se debe intentar utilizar Firebase Admin SDK ni credenciales de servicio en Render para escribir resultados privilegiados.

Las puntuaciones que el estudiante guarda con su token de Firebase son datos propios y editables. No deben utilizarse para:
- calificaciones oficiales;
- decisiones de aprobación institucional;
- certificados;
- analítica académica que requiera integridad demostrable.

Para incorporar calificaciones inviolables y registros oficiales será necesario un servicio de almacenamiento/backend confiable separado, o convertir el proyecto de Google en un proyecto estándar con facturación. No activar ninguna de esas opciones sin consentimiento explícito del propietario.

## Despliegue

Actualizar los archivos de GitHub o Render no publica las reglas de Firestore automáticamente. Las reglas deben revisarse y publicarse explícitamente en el proyecto Firebase correspondiente. Antes de habilitar estudiantes reales, probar autenticación, aislamiento entre usuarios y permisos de docentes y SUPER_ADMIN.

No almacenar claves privadas, credenciales administrativas ni secretos en el repositorio.
