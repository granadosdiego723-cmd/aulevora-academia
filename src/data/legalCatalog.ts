import type {
  LegalDocSlug,
  LegalDocumentRecord,
  LegalEntityConfigRecord,
  TechProviderEntry,
} from '../types/academy';

export const DRAFT_LEGAL_BANNER_LABEL = 'DRAFT — PENDIENTE DE REVISIÓN JURÍDICA';

export const LEGAL_DOC_SLUGS: LegalDocSlug[] = [
  'aviso-privacidad-integral',
  'aviso-privacidad-simplificado',
  'terminos-condiciones',
  'contratacion-educativa',
  'pagos-cancelaciones-reembolsos',
  'politica-cookies',
  'propiedad-intelectual',
  'uso-aceptable',
  'aviso-inteligencia-artificial',
  'certificados-constancias',
  'contacto-privacidad',
];

export const DEFAULT_LEGAL_ENTITY_CONFIG: LegalEntityConfigRecord = {
  id: 'entityConfig',
  entityName: 'Diego Granados Villagómez',
  commercialName: 'AULEVORA — Academia Digital',
  rfc: '',
  address:
    'Ejido 68, Col. San Juan Tepepan, C.P. 16020, Alcaldía Xochimilco, Ciudad de México, México',
  privacyEmail: 'academiaaulevora@gmail.com',
  supportEmail: 'academiaaulevora@gmail.com',
  phone: '+52 220 469 8077',
  websiteUrl: 'https://aulevora-academia-1.onrender.com',
  dataOfficerName: 'Diego Granados Villagómez',
  jurisdiction: 'Ciudad de México, México',
  emailProviderStatus: 'not_connected',
  emailProviderName: '',
  paymentGatewayStatus: 'not_connected',
  paymentGatewayName: '',
  analyticsStatus: 'connected',
  analyticsName: 'Google Tag Manager (GTM-KMDP94GH)',
  hostingNotes: 'Entorno gestionado en infraestructura cloud con cifrado TLS (dominio propio configurable)',
  updatedBy: 'Diego Granados Villagómez (AULEVORA — Academia Digital)',
  updatedAt: null,
};

export interface MissingLegalFieldItem {
  key: keyof LegalEntityConfigRecord;
  label: string;
  placeholder: string;
  requiredFor: string;
}

export const MISSING_LEGAL_FIELDS_SPEC: MissingLegalFieldItem[] = [
  {
    key: 'entityName',
    label: 'Razón social o nombre completo del responsable',
    placeholder: '[RAZÓN SOCIAL O PERSONA FÍSICA RESPONSABLE — PENDIENTE]',
    requiredFor: 'Avisos de Privacidad, Términos, Contratación, Pagos y Propiedad Intelectual',
  },
  {
    key: 'rfc',
    label: 'Registro Federal de Contribuyentes (RFC)',
    placeholder: '[RFC DEL RESPONSABLE — PENDIENTE]',
    requiredFor: 'Política de Pagos, Facturación CFDI y Contratación Educativa',
  },
  {
    key: 'address',
    label: 'Domicilio físico / fiscal completo en México',
    placeholder: '[DOMICILIO COMPLETO EN MÉXICO PARA OÍR Y RECIBIR NOTIFICACIONES — PENDIENTE]',
    requiredFor: 'Aviso de Privacidad Integral (LFPDPPP) y Notificaciones Legales',
  },
  {
    key: 'privacyEmail',
    label: 'Correo oficial de privacidad y Derechos ARCO',
    placeholder: '[CORREO OFICIAL DE PRIVACIDAD Y ARCO — PENDIENTE]',
    requiredFor: 'Avisos de Privacidad y Solicitudes ARCO',
  },
  {
    key: 'supportEmail',
    label: 'Correo oficial de soporte y atención legal',
    placeholder: '[CORREO OFICIAL DE SOPORTE Y ATENCIÓN AL ESTUDIANTE — PENDIENTE]',
    requiredFor: 'Términos, Contratación, Reembolsos y Uso de IA',
  },
  {
    key: 'phone',
    label: 'Teléfono oficial de atención en México',
    placeholder: '[TELÉFONO DE ATENCIÓN — PENDIENTE]',
    requiredFor: 'Contratación Educativa y Atención al Consumidor',
  },
  {
    key: 'websiteUrl',
    label: 'Dominio web oficial en producción',
    placeholder: '[DOMINIO WEB OFICIAL HTTPS://... — PENDIENTE]',
    requiredFor: 'Avisos de Privacidad, Cookies y Actualizaciones',
  },
  {
    key: 'dataOfficerName',
    label: 'Departamento o persona responsable de Datos Personales',
    placeholder: '[DEPARTAMENTO O PERSONA RESPONSABLE DE DATOS PERSONALES — PENDIENTE]',
    requiredFor: 'Aviso de Privacidad Integral y Procedimiento ARCO',
  },
  {
    key: 'jurisdiction',
    label: 'Ciudad y tribunales competentes en México',
    placeholder: '[CIUDAD Y TRIBUNALES COMPETENTES EN MÉXICO — PENDIENTE]',
    requiredFor: 'Términos y Condiciones y Contratación Educativa',
  },
];

export function getTechProvidersInventory(config: LegalEntityConfigRecord): TechProviderEntry[] {
  return [
    {
      id: 'google-firebase',
      name: 'Google Firebase (Auth & Cloud Firestore)',
      category: 'Autenticación y base de datos',
      connectionStatus: 'connected',
      purpose:
        'Autenticación institucional con cuenta de Google y almacenamiento cifrado de perfiles, solicitudes de inscripción, cursos autorizados, evaluaciones, registros de consentimiento y solicitudes ARCO.',
      dataProcessed:
        'UID, nombre visible, correo electrónico verificado, fotografía de perfil de Google (si existe), registros académicos y solicitudes ingresadas por el titular.',
      notes: 'Conectado y activo en la arquitectura actual de AULEVORA — Academia Digital.',
    },
    {
      id: 'google-cloud',
      name: 'Google Cloud Platform',
      category: 'Infraestructura en la nube',
      connectionStatus: 'connected',
      purpose:
        'Infraestructura subyacente de Cloud Firestore, ejecución de servidor backend y seguridad perimetral.',
      dataProcessed: 'Metadatos técnicos de operación, registros de acceso y respaldo de base de datos.',
      notes: 'Conectado como infraestructura base de Firebase y del servidor de aplicación.',
    },
    {
      id: 'gemini-api',
      name: 'Google Gemini API',
      category: 'Inteligencia Artificial (Asistente AULEVORA)',
      connectionStatus: 'connected',
      purpose:
        'Generación automatizada de respuestas de orientación académica sobre áreas de formación, catálogo oficial de 13 programas y procesos de compra/acceso desde el servidor.',
      dataProcessed:
        'Texto de las consultas enviadas voluntariamente por el usuario en el chat de orientación. No se recomienda ingresar datos sensibles ni bancarios.',
      notes: 'Conectado exclusivamente en el servidor backend; la clave API nunca se expone en el navegador.',
    },
    {
      id: 'email-provider',
      name: config.emailProviderName.trim() || 'Proveedor de correo transaccional [PENDIENTE DE DEFINIR]',
      category: 'Correo electrónico transaccional',
      connectionStatus: config.emailProviderStatus,
      purpose:
        config.emailProviderStatus === 'connected'
          ? 'Envío de notificaciones operativas, seguimiento de solicitudes y atención de privacidad.'
          : 'Aún no conectado. Cuando se integre, deberá declararse el proveedor exacto y su domicilio/política de privacidad.',
      dataProcessed:
        config.emailProviderStatus === 'connected'
          ? 'Nombre y correo electrónico del destinatario.'
          : 'Ningún dato transferido actualmente (servicio no conectado).',
      notes:
        config.emailProviderStatus === 'connected'
          ? 'Declarado como conectado en AULEVORA CONTROL.'
          : 'No conectado actualmente en la plataforma.',
    },
    {
      id: 'payment-gateway',
      name: config.paymentGatewayName.trim() || 'Pasarela de pagos en línea [ENLACES EXTERNOS AUTORIZADOS]',
      category: 'Procesamiento de pagos / Checkout',
      connectionStatus: config.paymentGatewayStatus,
      purpose:
        config.paymentGatewayStatus === 'connected'
          ? 'Procesamiento de pagos autorizados y emisión de comprobantes.'
          : 'AULEVORA gestiona enlaces de pago externos verificados por proveedor autorizado y transferencia bancaria en MXN; nunca almacena números de tarjeta ni CVV.',
      dataProcessed:
        config.paymentGatewayStatus === 'connected'
          ? 'Datos de transacción tokenizados por el procesador certificado.'
          : 'Ningún dato financiero de tarjeta ni CVV se almacena en la plataforma.',
      notes:
        config.paymentGatewayStatus === 'connected'
          ? 'Declarado como conectado en AULEVORA CONTROL.'
          : 'No se solicitan ni almacenan números de tarjeta ni CVV dentro de la plataforma.',
    },
    {
      id: 'hosting',
      name: 'Infraestructura de Hosting Web',
      category: 'Alojamiento y entrega de plataforma',
      connectionStatus: 'connected',
      purpose: 'Entrega de la aplicación web, rutas protegidas y API de verificación de roles.',
      dataProcessed: 'Dirección IP técnica de solicitud, encabezados HTTP estándar y tráfico TLS cifrado.',
      notes: config.hostingNotes || 'Entorno gestionado en infraestructura cloud (dominio propio pendiente de definir).',
    },
    {
      id: 'analytics',
      name: config.analyticsName.trim() || 'Herramientas de analítica externa [NINGUNA CONECTADA]',
      category: 'Analítica y medición externa',
      connectionStatus: config.analyticsStatus,
      purpose:
        config.analyticsStatus === 'connected'
          ? 'Medición estadística agregada de uso de la plataforma.'
          : 'No conectado actualmente. No se utilizan píxeles publicitarios ni herramientas de analítica de terceros.',
      dataProcessed:
        config.analyticsStatus === 'connected'
          ? 'Eventos de navegación conforme a la Política de Cookies.'
          : 'Ningún dato enviado a terceros de analítica actualmente.',
      notes:
        config.analyticsStatus === 'connected'
          ? 'Declarado como conectado en AULEVORA CONTROL.'
          : 'Sin rastreadores de terceros activos.',
    },
  ];
}

export function interpolateLegalContent(
  rawText: string,
  config: LegalEntityConfigRecord
): string {
  const valueOrPlaceholder = (val: string, placeholder: string) =>
    val && val.trim().length > 0 ? val.trim() : placeholder;

  const map: Record<string, string> = {
    '{{ENTITY_NAME}}': valueOrPlaceholder(
      config.entityName,
      '[RAZÓN SOCIAL O PERSONA FÍSICA RESPONSABLE — PENDIENTE]'
    ),
    '{{COMMERCIAL_NAME}}': valueOrPlaceholder(config.commercialName, 'AULEVORA — Academia Digital'),
    '{{RFC}}': valueOrPlaceholder(config.rfc, '[RFC DEL RESPONSABLE — PENDIENTE]'),
    '{{ADDRESS}}': valueOrPlaceholder(
      config.address,
      '[DOMICILIO COMPLETO EN MÉXICO PARA OÍR Y RECIBIR NOTIFICACIONES — PENDIENTE]'
    ),
    '{{PRIVACY_EMAIL}}': valueOrPlaceholder(
      config.privacyEmail,
      '[CORREO OFICIAL DE PRIVACIDAD Y ARCO — PENDIENTE]'
    ),
    '{{SUPPORT_EMAIL}}': valueOrPlaceholder(
      config.supportEmail,
      '[CORREO OFICIAL DE SOPORTE Y ATENCIÓN AL ESTUDIANTE — PENDIENTE]'
    ),
    '{{PHONE}}': valueOrPlaceholder(config.phone, '[TELÉFONO DE ATENCIÓN — PENDIENTE]'),
    '{{WEBSITE_URL}}': valueOrPlaceholder(
      config.websiteUrl,
      '[DOMINIO WEB OFICIAL HTTPS://... — PENDIENTE]'
    ),
    '{{DATA_OFFICER}}': valueOrPlaceholder(
      config.dataOfficerName,
      '[DEPARTAMENTO O PERSONA RESPONSABLE DE DATOS PERSONALES — PENDIENTE]'
    ),
    '{{JURISDICTION}}': valueOrPlaceholder(
      config.jurisdiction,
      '[CIUDAD Y TRIBUNALES COMPETENTES EN MÉXICO — PENDIENTE]'
    ),
    '{{EMAIL_PROVIDER_LINE}}':
      config.emailProviderStatus === 'connected'
        ? `${config.emailProviderName.trim() || '[NOMBRE DEL PROVEEDOR DE CORREO]'} (Conectado)`
        : 'No conectado actualmente (pendiente de selección e integración)',
    '{{PAYMENT_GATEWAY_LINE}}':
      config.paymentGatewayStatus === 'connected'
        ? `${config.paymentGatewayName.trim() || '[NOMBRE DEL PROVEEDOR DE PAGOS]'} (Conectado)`
        : 'Enlaces de pago externos autorizados y transferencia bancaria en MXN (AULEVORA nunca solicita ni almacena números de tarjeta ni CVV)',
    '{{ANALYTICS_LINE}}':
      config.analyticsStatus === 'connected'
        ? `${config.analyticsName.trim() || '[HERRAMIENTA DE ANALÍTICA]'} (Conectada)`
        : 'No conectada actualmente (sin rastreadores publicitarios ni analítica externa activa)',
  };

  let output = rawText;
  for (const [token, replacement] of Object.entries(map)) {
    output = output.split(token).join(replacement);
  }
  return output;
}

export function getMissingLegalFieldsCount(config: LegalEntityConfigRecord): number {
  return MISSING_LEGAL_FIELDS_SPEC.filter((item) => {
    const val = config[item.key];
    return typeof val !== 'string' || val.trim().length === 0;
  }).length;
}

export const DEFAULT_LEGAL_DOCUMENTS: LegalDocumentRecord[] = [
  {
    slug: 'aviso-privacidad-integral',
    orderIndex: 1,
    title: 'Aviso de Privacidad Integral',
    shortTitle: 'Privacidad Integral',
    category: 'Privacidad y Datos Personales',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Documento marco conforme a la legislación mexicana de protección de datos personales (LFPDPPP) sobre identidad del responsable, finalidades primarias y secundarias, proveedores tecnológicos y Derechos ARCO.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.
Este borrador está estructurado conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su normativa aplicable en los Estados Unidos Mexicanos. Debe ser validado y completado por un asesor legal antes de su publicación definitiva.

1. IDENTIDAD Y DOMICILIO DEL RESPONSABLE
{{ENTITY_NAME}}, operando comercialmente bajo la denominación {{COMMERCIAL_NAME}}, con domicilio para oír y recibir notificaciones en {{ADDRESS}}, y sitio web {{WEBSITE_URL}}, es el responsable del uso, tratamiento y protección de sus datos personales.
Departamento o persona responsable de datos personales: {{DATA_OFFICER}}.
Correo oficial de privacidad y Derechos ARCO: {{PRIVACY_EMAIL}}.
Teléfono de atención: {{PHONE}}.

2. DATOS PERSONALES QUE RECOPILAMOS
Para las finalidades señaladas en el presente Aviso de Privacidad, únicamente recopilamos los datos personales que usted proporciona directamente al autenticarse con su cuenta de Google o al llenar formularios en la plataforma:
• Datos de identificación y acceso: nombre completo o nombre visible, correo electrónico verificado, identificador único de cuenta (UID) y fotografía de perfil proporcionada por Google Auth (cuando exista).
• Datos de contacto y admisión: teléfono o WhatsApp, país/zona horaria, programa de interés, modalidad preferida y objetivo de aprendizaje en solicitudes de inscripción o contacto.
• Datos académicos dentro de la plataforma: cursos autorizados, avance por módulos asíncronos, prácticas formativas, entregas de proyectos integradores y constancias emitidas por {{COMMERCIAL_NAME}}.
• Evidencias de aceptación legal: versión aceptada de documentos legales, fecha/hora del servidor, declaración de mayoría de edad o datos del padre, madre o tutor (nombre y correo del tutor cuando el participante sea menor de edad) y estado explícito de consentimientos opcionales.

3. DATOS FINANCIEROS, PATRIMONIALES Y DATOS PERSONALES SENSIBLES
• Datos personales sensibles: {{COMMERCIAL_NAME}} NO solicita ni recopila datos personales sensibles (origen racial o étnico, estado de salud, información genética, creencias religiosas, filosóficas o morales, afiliación sindical, opiniones políticas o preferencia sexual). Solicitamos expresamente a las personas usuarias abstenerse de ingresar este tipo de información en formularios abiertos o en el Asistente AULEVORA.
• Datos financieros o patrimoniales: Los pagos de los 13 programas digitales ($250 MXN cada uno) se realizan mediante enlaces de pago externos operados por proveedores certificados o mediante transferencia bancaria confirmada por WhatsApp oficial (+52 220 469 8077). {{COMMERCIAL_NAME}} NO solicita ni almacena números de tarjeta bancaria, fechas de vencimiento ni códigos CVV dentro de la plataforma; únicamente resguarda referencias de operación y estatus administrativo de pago para habilitar o gestionar el acceso al programa.

4. FINALIDADES DEL TRATAMIENTO (PRIMARIAS VS. SECUNDARIAS)
A) Finalidades Primarias (necesarias para la relación jurídica y prestación del servicio):
1. Verificar su identidad, autenticar su acceso mediante Google y asignar su portal autorizado conforme al control de acceso basado en roles (AULEVORA CAMPUS, AULEVORA FACULTY o administración).
2. Registrar, validar y dar seguimiento a sus compras en pesos mexicanos ($250 MXN por programa), enlaces de pago externos, referencias bancarias y consultas institucionales.
3. Administrar su acceso 100 % asíncrono a los cursos autorizados, módulos, materiales digitales, actividades interactivas, evaluaciones formativas y constancias internas de finalización.
4. Mantener la seguridad de la plataforma, prevenir accesos no autorizados, conservar evidencias de aceptación legal y atender solicitudes de soporte o Derechos ARCO.
5. Verificar, cuando corresponda, la autorización de madre, padre o tutor legal respecto de personas menores de edad.

B) Finalidades Secundarias (NO son necesarias para el servicio — requieren consentimiento explícito y sin casillas premarcadas):
1. Enviar comunicaciones informativas o novedades sobre nuevos programas digitales de {{COMMERCIAL_NAME}}.
2. Realizar encuestas voluntarias de calidad educativa y mejora de experiencia académica.

Mecanismo de negativa para finalidades secundarias: En ningún formulario existen casillas premarcadas para finalidades comerciales o promocionales. Si usted no marca la casilla opcional correspondiente, NO se registrará consentimiento promocional. Asimismo, puede manifestar su negativa o revocarla en cualquier momento enviando una solicitud en la sección "Contacto y Solicitudes de Privacidad" o al correo {{PRIVACY_EMAIL}}.

5. TRANSFERENCIAS Y ENCARGADOS DEL TRATAMIENTO (PROVEEDORES TECNOLÓGICOS)
{{COMMERCIAL_NAME}} no vende ni comercializa sus datos personales. Para operar técnicamente la plataforma, sus datos pueden ser tratados bajo figuras de remisión por proveedores tecnológicos que actúan como encargados del tratamiento:
• Google Firebase (Auth y Cloud Firestore): Conectado actualmente — autenticación con Google y almacenamiento en base de datos.
• Google Cloud Platform: Conectado actualmente — infraestructura en la nube y ejecución del servidor.
• Google Gemini API: Conectado actualmente — procesamiento en servidor de consultas enviadas voluntariamente al Asistente AULEVORA.
• Proveedor de correo electrónico: {{EMAIL_PROVIDER_LINE}}.
• Procesamiento de pagos externos: {{PAYMENT_GATEWAY_LINE}}.
• Herramientas de analítica externa: {{ANALYTICS_LINE}}.
Cualquier transferencia nacional o internacional que requiera consentimiento expreso conforme a la LFPDPPP será informada y recabada previamente antes de realizarse.

6. DERECHOS ARCO Y REVOCACIÓN DEL CONSENTIMIENTO
Usted (o su representante legal debidamente acreditado) tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso); solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); solicitar que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada adecuadamente (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición). También puede revocar el consentimiento otorgado para el tratamiento de sus datos personales.

Procedimiento para ejercer Derechos ARCO o Revocación:
1. Enviar solicitud mediante el formulario autenticado en la sección "Contacto y Solicitudes de Privacidad" de este Centro Legal o al correo {{PRIVACY_EMAIL}}.
2. Incluir nombre completo del titular, correo electrónico asociado a su cuenta, descripción clara de los datos y derecho que desea ejercer, así como documentación que acredite identidad (o representación legal en caso de tutor).
3. Plazos orientativos conforme a la legislación mexicana (sujetos a validación jurídica final): acuse de recepción inmediato en plataforma, determinación comunicada en un plazo máximo de 20 días hábiles y ejecución dentro de los 15 días hábiles siguientes en caso de resultar procedente.

7. OPCIONES Y MEDIOS PARA LIMITAR EL USO O DIVULGACIÓN DE SUS DATOS
Además del procedimiento ARCO, usted puede solicitar su registro en el listado interno de exclusión de comunicaciones promocionales de {{COMMERCIAL_NAME}} a través de {{PRIVACY_EMAIL}}, y cuando resulte aplicable en México, consultar su inscripción en el Registro Público para Evitar Publicidad (REPEP) ante la PROFECO.

8. MENORES DE EDAD
Los servicios que impliquen aceptación de contratos educativos o contratación futura están destinados a personas mayores de 18 años o, en el caso de menores de edad, únicamente con la autorización verificable y supervisión de su madre, padre o tutor legal. Si detectamos datos de un menor recabados sin la autorización correspondiente, procederemos a suspender la cuenta y gestionar su cancelación segura.

9. USO DE COOKIES Y TECNOLOGÍAS SIMILARES
La plataforma utiliza exclusivamente almacenamiento técnico estrictamente necesario para mantener su sesión segura de autenticación y navegación. Consulte los detalles completos en nuestra Política de Cookies.

10. PROCEDIMIENTO PARA COMUNICAR CAMBIOS AL AVISO DE PRIVACIDAD
El presente Aviso de Privacidad puede sufrir modificaciones derivadas de cambios legales, regulatorios o de nuevos servicios tecnológicos. Cualquier actualización será publicada en el Centro Legal de {{WEBSITE_URL}} indicando el número de versión, fecha de actualización y resumen de cambios.`,
  },
  {
    slug: 'aviso-privacidad-simplificado',
    orderIndex: 2,
    title: 'Aviso de Privacidad Simplificado',
    shortTitle: 'Privacidad Simplificado',
    category: 'Privacidad y Datos Personales',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Resumen ejecutivo de puesta a disposición inmediata antes de recabar datos personales en acceso, compras, contacto o solicitudes de privacidad.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

RESPONSABLE DEL TRATAMIENTO
{{ENTITY_NAME}} (nombre comercial {{COMMERCIAL_NAME}}), con domicilio en {{ADDRESS}}, es responsable del tratamiento de los datos personales que nos proporcione a través de {{WEBSITE_URL}}.

FINALIDADES PRIMARIAS (NECESARIAS PARA EL SERVICIO)
Utilizaremos sus datos de identificación, contacto y seguimiento académico exclusivamente para:
• Autenticar su acceso seguro con Google y habilitar su portal correspondiente (AULEVORA CAMPUS o AULEVORA FACULTY).
• Registrar, confirmar y dar seguimiento a compras de los 13 programas digitales ($250 MXN c/u) y consultas de atención al estudiante.
• Gestionar cursos autorizados en modalidad 100 % asíncrona, evaluaciones formativas, constancias internas y evidencias de aceptación legal.
• Atender solicitudes de soporte (WhatsApp oficial +52 220 469 8077) y el ejercicio de sus Derechos ARCO.

FINALIDADES SECUNDARIAS (OPCIONALES)
De manera adicional, y ÚNICAMENTE si usted marca de forma libre y voluntaria la casilla correspondiente (nunca premarcada), podremos utilizar su correo electrónico para enviarle novedades de programas digitales de {{COMMERCIAL_NAME}}. La negativa para estas finalidades secundarias no afecta su acceso ni compra en la plataforma.

DATOS SENSIBLES Y PAGOS
No solicitamos datos personales sensibles ni almacenamos números de tarjeta bancaria ni CVV dentro de la plataforma. Los pagos se procesan a través de enlaces externos autorizados o transferencia bancaria verificada. Por favor no comparta datos sensibles ni bancarios en formularios abiertos o en el Asistente AULEVORA.

CONSULTA DEL AVISO INTEGRAL Y DERECHOS ARCO
Usted puede consultar el Aviso de Privacidad Integral completo, conocer a nuestros proveedores tecnológicos y ejercer sus Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición) o revocar su consentimiento en la sección "Aviso de Privacidad Integral" y "Contacto y Solicitudes de Privacidad" de este Centro Legal, o escribiendo a {{PRIVACY_EMAIL}}.`,
  },
  {
    slug: 'terminos-condiciones',
    orderIndex: 3,
    title: 'Términos y Condiciones de Uso',
    shortTitle: 'Términos y Condiciones',
    category: 'Términos y Contratación',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Reglas generales de acceso a la plataforma AULEVORA — Academia Digital, cuentas Google, roles RBAC, reglas para menores de edad, límites de responsabilidad y jurisdicción en México.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. OBJETO Y ACEPTACIÓN
Los presentes Términos y Condiciones regulan el acceso y uso de la plataforma educativa digital {{COMMERCIAL_NAME}}, operada por {{ENTITY_NAME}}, con domicilio en {{ADDRESS}}, teléfono / WhatsApp oficial {{PHONE}} y correo de soporte {{SUPPORT_EMAIL}}. Al crear o utilizar una cuenta, o al marcar la casilla de aceptación expresa en los flujos habilitados, la persona usuaria acepta sujetarse a estos Términos y a las políticas complementarias vigentes.

2. ELEGIBILIDAD Y REGLAS PARA MENORES DE EDAD
• El uso contractual de la plataforma y la aceptación de obligaciones jurídicas están reservados a personas mayores de 18 años con plena capacidad legal conforme a la legislación mexicana.
• Participación de menores de edad: Las personas menores de 18 años NO pueden aceptar contratos educativos ni realizar compras por cuenta propia. Su registro o adquisición requiere expresamente la intervención, verificación de identidad y autorización previa de su madre, padre o tutor legal, quien asumirá la responsabilidad legal y la supervisión de su participación académica.
• {{COMMERCIAL_NAME}} se reserva el derecho de suspender cualquier cuenta o solicitud en la que no pueda acreditarse la autorización del padre, madre o tutor cuando corresponda.

3. CUENTAS, AUTENTICACIÓN Y CONTROL DE ROLES
El acceso a los portales privados se realiza mediante autenticación única con cuenta verificada de Google. Cada usuario recibe un rol verificado por el servidor (Estudiante en AULEVORA CAMPUS, Docente autorizado en AULEVORA FACULTY o Administración exclusiva). Queda estrictamente prohibido intentar modificar, eludir o suplantar roles, credenciales o permisos de acceso.

4. NATURALEZA DEL CATÁLOGO OFICIAL Y TRANSPARENCIA
El catálogo oficial de {{COMMERCIAL_NAME}} consta de 13 programas digitales en modalidad 100 % asíncrona con precio individual de $250 MXN, ofrecidos como formación digital práctica para el público general. La plataforma informa de manera transparente que los programas no constituyen educación superior con RVOE ni otorgan grados académicos oficiales. Consulte la Política de Certificados y Constancias para conocer el alcance exacto de las constancias emitidas.

5. PROPIEDAD INTELECTUAL Y CONDUCTA
Todo el software, diseño, marca, textos, materiales, lecciones y recursos están protegidos por la Política de Propiedad Intelectual. El comportamiento dentro de cursos y evaluaciones se rige por la Política de Uso Aceptable.

6. DISPONIBILIDAD, SOPORTE Y SUSPENSIÓN DE CUENTAS
{{COMMERCIAL_NAME}} procurará la continuidad operativa razonable de la plataforma, pudiendo realizar mantenimientos programados o actualizaciones de seguridad. Podremos suspender temporal o definitivamente cuentas ante incumplimientos graves de estos Términos, uso fraudulento, suplantación de identidad o falta de autorización parental en el caso de menores.

7. LIMITACIÓN DE RESPONSABILIDAD
En la máxima medida permitida por la legislación mexicana aplicable (incluyendo la Ley Federal de Protección al Consumidor sin renunciar a derechos irrenunciables del consumidor), {{ENTITY_NAME}} no será responsable por interrupciones imputables a proveedores de internet del usuario, fuerza mayor o uso indebido de las herramientas por parte de terceros.

8. MODIFICACIONES Y JURISDICCIÓN APLICABLE
Los cambios a estos Términos se publicarán con número de versión y fecha de actualización en el Centro Legal. Para la interpretación y cumplimiento de los presentes Términos, las partes se someten a las leyes aplicables de los Estados Unidos Mexicanos y a los tribunales competentes de {{JURISDICTION}} (sujeto a las competencias protectoras irrenunciables previstas por la ley mexicana).`,
  },
  {
    slug: 'contratacion-educativa',
    orderIndex: 4,
    title: 'Condiciones de Contratación Educativa',
    shortTitle: 'Contratación Educativa',
    category: 'Términos y Contratación',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Marco contractual para compra de los 13 programas asíncronos ($250 MXN c/u), requisitos de acceso, duración, evaluación, conducta, cancelaciones, reembolsos y soporte.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. PROCESO DE COMPRA Y HABILITACIÓN DE ACCESO
La adquisición de cada programa oficial de {{COMMERCIAL_NAME}} ($250 MXN por curso) se perfecciona una vez confirmado el pago real mediante enlace de pago externo verificado o validación administrativa de transferencia bancaria. El acceso se habilita exclusivamente en la cuenta de Google del estudiante dentro de AULEVORA CAMPUS; no existen accesos automáticos sin pago confirmado.

2. REQUISITOS DE ACCESO TÉCNICOS Y ACADÉMICOS
• Académicos: Los 13 programas oficiales de AULEVORA (AU-AI-101, AU-NV-101, AU-EV-101, AU-DS-101, AU-SA-101, AU-AC-101, AU-MP-101, AU-BI-103, AU-BI-102, AU-WR-101, AU-AV-101, AU-TK-101 y AU-LR-101) están diseñados desde cero para público general sin conocimientos previos obligatorios.
• Técnicos: Cuenta de correo verificada compatible con Google Auth, conexión estable a internet, navegador web actualizado y computadora, tablet o celular.
• Capacidad legal y menores de edad: Las personas menores de 18 años requieren aceptación y autorización expresa de su madre, padre o tutor legal para formalizar cualquier compra o inscripción.

3. MODALIDAD 100 % AUTOGESTIVA Y DURACIÓN
Todos los programas de {{COMMERCIAL_NAME}} se imparten en modalidad 100 % autogestiva: no exigen horarios fijos ni sesiones obligatorias en tiempo real. Cuando el docente asignado habilita clases en vivo opcionales o grabaciones, la asistencia es voluntaria y nunca bloquea el avance ni la obtención de la constancia. Cada programa integra entre 5 y 6 módulos estructurados, flashcards activas, evaluaciones formativas y recursos prácticos para avanzar completamente al ritmo del estudiante.

4. ACCESO AL CONTENIDO DIGITAL
Una vez confirmado el pago y habilitado el programa, el estudiante obtiene acceso personal, intransferible y no exclusivo al temario, lecciones digitales, materiales, actividades interactivas y evaluaciones dentro de AULEVORA CAMPUS ([DEFINIR PLAZO DE VIGENCIA / PERMANENCIA EN REVISIÓN JURÍDICA]).

5. REGLAS DE EVALUACIÓN Y SEGUIMIENTO ACADÉMICO
El avance del estudiante se registra de forma automática por cuenta de Google en Cloud Firestore (lecciones completadas, prácticas formativas calificadas en servidor y proyecto integrador). Para optar a una constancia de finalización, el estudiante deberá completar los módulos y criterios de evaluación definidos en el programa.

6. CONDUCTA DEL ESTUDIANTE Y RESPONSABILIDADES DEL PROVEEDOR
• Conducta del estudiante: Respetar la propiedad intelectual de los materiales digitales, mantener honestidad académica, proteger sus credenciales de acceso y abstenerse de redistribuir contenidos sin autorización escrita.
• Responsabilidades del proveedor ({{ENTITY_NAME}}): Brindar acceso al entorno digital autorizado tras la confirmación del pago, mantener la confidencialidad de los datos personales y del progreso académico, informar con claridad los alcances del programa y atender incidencias técnicas a través de {{SUPPORT_EMAIL}} y WhatsApp oficial {{PHONE}}.

7. CANCELACIONES, REEMBOLSOS Y SOPORTE
• Las cancelaciones, reembolsos y contracargos se regirán por la "Política de Pagos, Cancelaciones y Reembolsos" y por las disposiciones aplicables de la Ley Federal de Protección al Consumidor en México.
• Canal de soporte académico y técnico: WhatsApp oficial {{PHONE}} | Correo: {{SUPPORT_EMAIL}} | Horario de atención: [DEFINIR HORARIO OFICIAL EN MÉXICO].

8. SUSPENSIÓN O TERMINACIÓN DE CUENTAS
{{COMMERCIAL_NAME}} podrá suspender temporal o definitivamente el acceso de un estudiante ante incumplimientos graves de la Política de Uso Aceptable, reembolso/contracargo confirmado, vulneración de propiedad intelectual o falsedad en la autorización de tutor legal en casos de menores de edad, notificando el motivo al correo registrado.`,
  },
  {
    slug: 'pagos-cancelaciones-reembolsos',
    orderIndex: 5,
    title: 'Política de Pagos, Cancelaciones y Reembolsos',
    shortTitle: 'Pagos y Reembolsos',
    category: 'Términos y Contratación',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Reglas claras sobre el precio oficial de $250 MXN por programa, enlaces de pago externos, transferencia bancaria, verificación antes de habilitar acceso, CFDI, cancelaciones y reembolsos.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. PRECIO OFICIAL, MONEDA Y MODELO DE COMPRA
• Cada uno de los 13 programas digitales oficiales de {{COMMERCIAL_NAME}} tiene un precio individual de $250 MXN (pesos mexicanos), exhibido de forma clara y transparente conforme a la Ley Federal de Protección al Consumidor (LFPC).
• Métodos de pago habilitados: enlaces de pago externos configurados por la administración con proveedores autorizados (tarjeta bancaria / checkout externo) y transferencia bancaria en MXN coordinada vía WhatsApp oficial ({{PHONE}}). Estado de integración declarada: {{PAYMENT_GATEWAY_LINE}}.
• {{COMMERCIAL_NAME}} nunca solicita ni almacena números de tarjeta bancaria ni códigos CVV dentro de la plataforma.

2. VERIFICACIÓN DE PAGO Y ACTIVACIÓN DE ACCESO
• Ningún acceso a cursos se habilita de forma automática sin confirmación real del pago.
• Cuando el pago se procesa mediante enlace externo con webhook verificado o tras validar el comprobante de transferencia bancaria, el acceso al programa queda vinculado de forma permanente a la cuenta de Google del estudiante en AULEVORA CAMPUS.

3. PROHIBICIÓN DE COMPRAS POR MENORES SIN AUTORIZACIÓN
Las personas menores de 18 años NO están autorizadas para realizar compras ni ingresar medios de pago por cuenta propia. Toda adquisición relacionada con un participante menor de edad deberá realizarse directamente por su madre, padre o tutor legal debidamente identificado.

4. FACTURACIÓN ELECTRÓNICA (CFDI EN MÉXICO)
Una vez completada la configuración fiscal de {{ENTITY_NAME}} (RFC: {{RFC}}), la persona usuaria podrá solicitar su Comprobante Fiscal Digital por Internet (CFDI) dentro de [DEFINIR PLAZO FISCAL — EJ. EL MES CALENDARIO DEL PAGO] proporcionando su Constancia de Situación Fiscal y uso de CFDI en el canal {{SUPPORT_EMAIL}}.

5. CANCELACIONES, REEMBOLSOS Y REVOCACIÓN DE ACCESO (PARÁMETROS A VALIDAR POR REVISIÓN JURÍDICA)
• Antes de la confirmación del pago: El usuario puede desistir de su solicitud sin penalización.
• Derecho de revocación y reembolsos: [DEFINIR PLAZO DE REEMBOLSO — EJ. 5 DÍAS HÁBILES CONFORME AL ART. 56 LFPC CUANDO APLIQUE, O CONDICIONES PROPORCIONALES SI YA SE CONSUMIÓ CONTENIDO DIGITAL].
• Efecto del reembolso o contracargo: En caso de reembolso aprobado o contracargo confirmado por el proveedor de pagos, el acceso al programa correspondiente será revocado automáticamente conservando únicamente el registro histórico administrativo.
• Procedimiento de reembolso: Enviar solicitud a {{SUPPORT_EMAIL}} o vía WhatsApp oficial ({{PHONE}}) con referencia de pago y correo de registro. Los reembolsos aprobados se devolverán al mismo medio de pago dentro de [DEFINIR PLAZO BANCARIO — EJ. 5 A 15 DÍAS HÁBILES].`,
  },
  {
    slug: 'politica-cookies',
    orderIndex: 6,
    title: 'Política de Cookies y Tecnologías Similares',
    shortTitle: 'Política de Cookies',
    category: 'Privacidad y Datos Personales',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Detalle transparente de las tecnologías técnicas estrictamente necesarias de Firebase Auth y confirmación de ausencia actual de rastreadores publicitarios.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. ¿QUÉ SON LAS COOKIES Y EL ALMACENAMIENTO LOCAL?
Las cookies, el almacenamiento local (localStorage / IndexedDB) y tecnologías similares son pequeños archivos o registros que el navegador guarda para permitir el funcionamiento seguro de una aplicación web, recordar sesiones autenticadas y mantener la navegación operativa.

2. TECNOLOGÍAS REALMENTE UTILIZADAS ACTUALMENTE EN {{COMMERCIAL_NAME}}
Con apego estricto a la transparencia tecnológica, declaramos únicamente lo que se encuentra realmente conectado en la plataforma:
• Tecnologías estrictamente necesarias (Activas): Google Firebase Authentication utiliza mecanismos locales del navegador (IndexedDB / tokens de sesión temporales) estrictamente indispensables para autenticar su cuenta de Google, verificar su rol autorizado en el servidor y proteger los portales privados contra accesos no autorizados. También se guarda temporalmente en sessionStorage la intención de compra de un programa mientras completa el inicio de sesión con Google.
• Cookies publicitarias, de perfilado o retargeting: NO se utilizan actualmente.
• Herramientas de analítica externa: {{ANALYTICS_LINE}}.

3. CAMBIOS FUTUROS Y CONSENTIMIENTO
En caso de que {{ENTITY_NAME}} incorpore en el futuro cookies no esenciales (por ejemplo, medición estadística de terceros o personalización), esta política será actualizada y se habilitará un mecanismo de configuración granular sin opciones comerciales premarcadas antes de activar dichas tecnologías.

4. GESTIÓN Y DESACTIVACIÓN DESDE SU NAVEGADOR
Usted puede configurar su navegador (Chrome, Safari, Firefox, Edge u otros) para bloquear o eliminar cookies y almacenamiento local en cualquier momento. Tenga en cuenta que deshabilitar las tecnologías estrictamente necesarias de autenticación puede impedir el inicio de sesión seguro en AULEVORA CAMPUS o AULEVORA FACULTY.

Para dudas sobre esta política, escriba a {{PRIVACY_EMAIL}}.`,
  },
  {
    slug: 'propiedad-intelectual',
    orderIndex: 7,
    title: 'Política de Propiedad Intelectual',
    shortTitle: 'Propiedad Intelectual',
    category: 'Propiedad Intelectual y Uso',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Titularidad de contenidos educativos, marca AULEVORA — Academia Digital, licencias permitidas para estudiantes y docentes, prohibiciones de redistribución y canal de reportes.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. TITULARIDAD DE DERECHOS Y CONTENIDOS PROTEGIDOS
Todos los contenidos originales creados, licenciados o dispuestos en {{COMMERCIAL_NAME}} son propiedad de {{ENTITY_NAME}} o de sus respectivos titulares licenciantes y se encuentran protegidos por la Ley Federal del Derecho de Autor, la Ley Federal de Protección a la Propiedad Industrial de México y tratados internacionales aplicables. Esto incluye de manera enunciativa más no limitativa:
• Lecciones digitales escritas, infografías, diagramas, temarios, metodologías y guías académicas de los 13 programas oficiales.
• Materiales didácticos, ejercicios prácticos, actividades interactivas, evaluaciones y rúbricas.
• Presentaciones, interfaces, diseños gráficos y recursos descargables.
• La marca y denominación {{COMMERCIAL_NAME}}, logotipos oficiales, signos distintivos e identidad visual ([ESTADO DE REGISTRO ANTE IMPI — PENDIENTE DE VALIDAR Y COMPLETAR]).

2. LICENCIA DE USO PERMITIDA A ESTUDIANTES
Mientras su acceso a un programa se encuentre activo y autorizado en AULEVORA CAMPUS, {{ENTITY_NAME}} concede al estudiante una licencia limitada, personal, revocable, no exclusiva y no transferible para visualizar y descargar los recursos expresamente marcados como descargables únicamente para su estudio y aprendizaje individual.
Queda estrictamente prohibido al estudiante:
• Copiar, revender, sublicenciar, publicar o distribuir lecciones, infografías, actividades o recursos en sitios de terceros, redes sociales o grupos de mensajería.
• Compartir su cuenta o credenciales de acceso con terceros.
• Realizar extracción automatizada (scraping) o entrenamiento masivo de modelos con contenidos propietarios de la plataforma.

3. LICENCIA Y MATERIALES PUBLICADOS POR DOCENTES (AULEVORA FACULTY)
Los docentes autorizados en AULEVORA FACULTY podrán subir y publicar guías, lecciones, evaluaciones y materiales únicamente en los cursos que tengan formalmente asignados. El docente declara contar con los derechos o autorizaciones necesarias sobre cualquier material que incorpore, sin infringir derechos de terceros. Los términos específicos de titularidad o licencia de obra docente se regirán por el contrato independiente celebrado entre el docente y {{ENTITY_NAME}} ([VINCULAR CONTRATO DE PRESTACIÓN DE SERVICIOS DOCENTES EN REVISIÓN JURÍDICA]).

4. PROYECTOS Y ENTREGAS DE ESTUDIANTES
El estudiante conserva la titularidad intelectual sobre sus propios proyectos originales elaborados durante el curso, otorgando a {{COMMERCIAL_NAME}} únicamente el permiso necesario para alojar, evaluar y retroalimentar dichas entregas dentro del entorno académico privado.

5. REPORTES DE PRESUNTAS INFRACCIONES
Si usted considera que algún material alojado vulnera derechos de autor o propiedad industrial, envíe notificación detallada a {{SUPPORT_EMAIL}} indicando obra afectada, ubicación exacta y acreditación de titularidad.`,
  },
  {
    slug: 'uso-aceptable',
    orderIndex: 8,
    title: 'Política de Uso Aceptable',
    shortTitle: 'Uso Aceptable',
    category: 'Propiedad Intelectual y Uso',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Normas de convivencia e integridad académica, prohibición de acceso no autorizado o evasión de controles de seguridad y medidas disciplinarias.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. PROPÓSITO
Esta Política establece las reglas de conducta obligatorias para todas las personas que acceden al sitio público, AULEVORA CAMPUS, AULEVORA FACULTY y al Asistente AULEVORA dentro de {{COMMERCIAL_NAME}}.

2. CONDUCTAS ESPERADAS EN LA COMUNIDAD ACADÉMICA
• Trato respetuoso, incluyente y profesional hacia estudiantes, docentes y equipo administrativo en evaluaciones, proyectos y canales de soporte.
• Honestidad e integridad académica en trabajos, prácticas formativas y proyectos integradores.
• Uso responsable y veraz de los canales de compra, soporte y privacidad.

3. CONDUCTAS ESTRICTAMENTE PROHIBIDAS
• Intentar acceder a portales, cursos no autorizados, datos financieros o información personal de otros usuarios, o evadir controles de seguridad y roles (RBAC).
• Suplantar la identidad de otra persona, declararse falsamente mayor de edad o falsificar autorizaciones de padre, madre o tutor.
• Publicar o transmitir contenido ilegal, discriminatorio, difamatorio, acosador, malicioso o que vulnere derechos de terceros.
• Introducir código malicioso, realizar ataques de denegación de servicio, automatización abusiva de solicitudes o manipulación de APIs.

4. MEDIDAS CORRECTIVAS Y SUSPENSIÓN DE CUENTAS
Ante el incumplimiento de esta Política, {{ENTITY_NAME}} podrá aplicar, según la gravedad del caso: advertencia formal, retiro de contenido infractor, suspensión temporal de la cuenta o cancelación definitiva de acceso, dejando registro auditable de la medida administrativa. Los reportes de conducta pueden enviarse a {{SUPPORT_EMAIL}}.`,
  },
  {
    slug: 'aviso-inteligencia-artificial',
    orderIndex: 9,
    title: 'Aviso de Uso de Inteligencia Artificial (Asistente AULEVORA)',
    shortTitle: 'Uso de IA (Asistente AULEVORA)',
    category: 'IA, Constancias y Atención ARCO',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Transparencia sobre el Asistente AULEVORA: naturaleza automatizada, limitaciones, qué información procesa, datos que NO deben compartirse y cómo solicitar atención humana.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. NATURALEZA AUTOMATIZADA DEL ASISTENTE AULEVORA
El Asistente AULEVORA es un sistema automatizado de orientación académica impulsado por modelos de lenguaje (Google Gemini API) operado desde el servidor de {{COMMERCIAL_NAME}}. Sus respuestas se generan de manera automatizada en tiempo real y NO sustituyen a un asesor humano, docente, ni asesoría legal, médica, fiscal o financiera profesional.

2. LIMITACIONES DEL SISTEMA
• Aunque el Asistente AULEVORA está instruido para responder estrictamente con base en el catálogo oficial de 13 programas asíncronos ($250 MXN c/u) de {{COMMERCIAL_NAME}}, los sistemas de inteligencia artificial generativa pueden presentar imprecisiones, omisiones o interpretaciones incompletas.
• Las respuestas del Asistente AULEVORA tienen carácter exclusivamente informativo y orientativo. No constituyen ofertas contractuales vinculantes, garantías de admisión, confirmación de pagos ni acreditaciones oficiales.
• En caso de discrepancia entre una respuesta del asistente y los documentos publicados en el Centro Legal o confirmados por la administración, prevalecerán siempre los documentos oficiales y confirmaciones administrativas.

3. QUÉ INFORMACIÓN PUEDE PROCESAR
El asistente procesa únicamente el texto de la consulta que usted escribe y el historial breve de la conversación activa para generar una respuesta contextualizada. La comunicación hacia el proveedor de modelo de IA (Google Gemini API) se realiza a través del servidor backend de la plataforma.

4. QUÉ DATOS NO DEBEN COMPARTIRSE CON EL ASISTENTE AULEVORA
Por su seguridad y privacidad, NO ingrese ni comparta en el chat del Asistente AULEVORA:
• Datos personales sensibles (salud, diagnósticos, religión, orientación política o sexual, origen étnico).
• Datos bancarios, números de tarjeta, NIP, contraseñas o claves de acceso.
• Documentos oficiales de identidad (INE, pasaporte, CURP, acta de nacimiento, RFC completo).
• Información personal identificable de terceras personas o de menores de edad.

5. CÓMO SOLICITAR ATENCIÓN HUMANA
Si prefiere hablar directamente con una persona del equipo de {{COMMERCIAL_NAME}}, requiere aclaración contractual, soporte académico o desea ejercer sus Derechos ARCO, puede acudir en cualquier momento a:
• WhatsApp oficial de atención: {{PHONE}} (https://wa.me/522204698077).
• Sección "Contacto y Solicitudes de Privacidad" para asuntos de datos personales.
• Correo directo de soporte: {{SUPPORT_EMAIL}} | Privacidad: {{PRIVACY_EMAIL}}.`,
  },
  {
    slug: 'certificados-constancias',
    orderIndex: 10,
    title: 'Política de Certificados y Constancias',
    shortTitle: 'Certificados y Constancias',
    category: 'IA, Constancias y Atención ARCO',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Transparencia educativa: alcance real de constancias internas de participación o finalización de AULEVORA — Academia Digital y aclaración expresa de ausencia de RVOE o grados oficiales.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. DECLARACIÓN EXPRESA DE TRANSPARENCIA EDUCATIVA
En cumplimiento del deber de información veraz, clara y comprobable frente a los estudiantes y consumidores en México:
• {{COMMERCIAL_NAME}} ({{ENTITY_NAME}}) es una academia digital de formación privada y continua en modalidad 100 % asíncrona.
• Los 13 programas del catálogo oficial de AULEVORA NO cuentan con Reconocimiento de Validez Oficial de Estudios (RVOE) ante la Secretaría de Educación Pública (SEP) ni ante autoridades educativas estatales o federales.
• Los documentos que emite {{COMMERCIAL_NAME}} NO constituyen títulos profesionales, cédulas, diplomas universitarios con validez oficial ni grados académicos de licenciatura, especialidad, maestría o doctorado.
• {{COMMERCIAL_NAME}} nunca declarará acreditaciones, registros ante STPS/DC-3 u organismos certificadores externos salvo que cuente con registro verificable vigente y lo indique expresamente en la ficha oficial del programa correspondiente.

2. QUÉ DOCUMENTOS SÍ PUEDE EMITIR {{COMMERCIAL_NAME}}
Conforme a sus propios programas y criterios internos de evaluación, {{COMMERCIAL_NAME}} podrá emitir:
• Constancias de participación: Acreditan la participación en una actividad formativa específica.
• Constancias o certificados privados de finalización: Acreditan que el estudiante completó el programa digital interno correspondiente y cumplió los criterios de evaluación establecidos por la academia.

3. REQUISITOS, VERIFICACIÓN Y REVOCACIÓN
• Cada constancia emitida dentro de la plataforma cuenta con un código interno de verificación (AU-CERT-*) asignado por la administración de {{COMMERCIAL_NAME}} y visible en el perfil AULEVORA CAMPUS del titular.
• Para obtener una constancia de finalización se requiere haber sido formalmente autorizado en el programa y cumplir con las evaluaciones o actividades aplicables.
• {{COMMERCIAL_NAME}} podrá revocar una constancia en caso de acreditarse suplantación de identidad, plagio grave o error material en su emisión, dejando registro en la bitácora administrativa.`,
  },
  {
    slug: 'contacto-privacidad',
    orderIndex: 11,
    title: 'Contacto y Solicitudes de Privacidad (Derechos ARCO)',
    shortTitle: 'Solicitudes ARCO',
    category: 'IA, Constancias y Atención ARCO',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Canal directo para ejercer Derechos ARCO, revocar consentimientos, limitar el uso de datos y consultar el estado real de sus solicitudes en Cloud Firestore.',
    changeSummary: 'Borrador actualizado para AULEVORA — Academia Digital (pendiente de revisión jurídica).',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal AULEVORA (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. CANALES DE ATENCIÓN DE PRIVACIDAD
Responsable del tratamiento: {{ENTITY_NAME}} ({{COMMERCIAL_NAME}})
Departamento / Responsable de Datos Personales: {{DATA_OFFICER}}
Correo oficial de privacidad y Derechos ARCO: {{PRIVACY_EMAIL}}
Correo de soporte general y atención humana: {{SUPPORT_EMAIL}}
Domicilio para notificaciones en México: {{ADDRESS}}
WhatsApp / Teléfono de atención: {{PHONE}}

2. ¿QUÉ PUEDE SOLICITAR DESDE ESTA SECCIÓN?
Mediante el formulario autenticado disponible debajo de este documento (o a través de {{PRIVACY_EMAIL}}), usted puede registrar formalmente:
• Derecho de Acceso: Conocer los datos personales que conservamos sobre su cuenta y el detalle de su tratamiento.
• Derecho de Rectificación: Solicitar la corrección de datos inexactos o incompletos.
• Derecho de Cancelación: Solicitar el bloqueo y supresión de datos cuando proceda legalmente.
• Derecho de Oposición: Oponerse al tratamiento de sus datos para finalidades específicas.
• Revocación del consentimiento: Retirar consentimientos previamente otorgados (incluyendo comunicaciones opcionales).
• Limitación de uso o divulgación: Solicitar exclusión de comunicaciones informativas.

3. REQUISITOS ORIENTATIVOS Y SEGUIMIENTO
• Al enviar su solicitud con su cuenta verificada de Google, el sistema genera un folio único almacenado de forma privada y aislada en Cloud Firestore.
• Para solicitudes que impliquen entrega de información sensible o representación de menores de edad, el equipo responsable podrá requerir acreditación adicional de identidad o patria potestad/tutela antes de ejecutar la solicitud.
• Plazos de respuesta de referencia conforme a la LFPDPPP (pendientes de ratificación por revisión jurídica): hasta 20 días hábiles para comunicar procedencia y 15 días hábiles adicionales para hacerla efectiva.`,
  },
];

export function getDefaultLegalDocument(slug: LegalDocSlug): LegalDocumentRecord {
  return (
    DEFAULT_LEGAL_DOCUMENTS.find((d) => d.slug === slug) || DEFAULT_LEGAL_DOCUMENTS[0]
  );
}
