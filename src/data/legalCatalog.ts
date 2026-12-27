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
  entityName: '',
  commercialName: 'NEXUS ACADEMY',
  rfc: '',
  address: '',
  privacyEmail: '',
  supportEmail: '',
  phone: '',
  websiteUrl: '',
  dataOfficerName: '',
  jurisdiction: '',
  emailProviderStatus: 'not_connected',
  emailProviderName: '',
  paymentGatewayStatus: 'not_connected',
  paymentGatewayName: '',
  analyticsStatus: 'not_connected',
  analyticsName: '',
  hostingNotes: 'Entorno gestionado en Google Cloud / AI Studio (dominio propio pendiente de definir)',
  updatedBy: 'Configuración inicial (pendiente de completar)',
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
      notes: 'Conectado y activo en la arquitectura actual de NEXUS ACADEMY.',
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
      category: 'Inteligencia Artificial (NEXUS AI Assistant)',
      connectionStatus: 'connected',
      purpose:
        'Generación automatizada de respuestas de orientación académica sobre escuelas, catálogo inicial y procesos de inscripción desde el servidor.',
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
          ? 'Declarado como conectado en NEXUS CONTROL.'
          : 'No conectado actualmente en la plataforma.',
    },
    {
      id: 'payment-gateway',
      name: config.paymentGatewayName.trim() || 'Pasarela de pagos en línea [PENDIENTE DE DEFINIR]',
      category: 'Procesamiento de pagos / Checkout',
      connectionStatus: config.paymentGatewayStatus,
      purpose:
        config.paymentGatewayStatus === 'connected'
          ? 'Procesamiento de pagos autorizados y emisión de comprobantes.'
          : 'No conectado actualmente. NEXUS ACADEMY no procesa tarjetas ni pagos en línea desde la plataforma en esta etapa.',
      dataProcessed:
        config.paymentGatewayStatus === 'connected'
          ? 'Datos de transacción tokenizados por el procesador certificado.'
          : 'Ningún dato financiero o bancario recopilado en línea actualmente.',
      notes:
        config.paymentGatewayStatus === 'connected'
          ? 'Declarado como conectado en NEXUS CONTROL.'
          : 'No conectado actualmente. No se solicitan números de tarjeta en el sitio.',
    },
    {
      id: 'hosting',
      name: 'Infraestructura de Hosting Web',
      category: 'Alojamiento y entrega de plataforma',
      connectionStatus: 'connected',
      purpose: 'Entrega de la aplicación web, rutas protegidas y API de verificación de roles.',
      dataProcessed: 'Dirección IP técnica de solicitud, encabezados HTTP estándar y tráfico TLS cifrado.',
      notes: config.hostingNotes || 'Entorno gestionado en Google Cloud (dominio propio pendiente de definir).',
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
          ? 'Declarado como conectado en NEXUS CONTROL.'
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
    '{{COMMERCIAL_NAME}}': valueOrPlaceholder(config.commercialName, 'NEXUS ACADEMY'),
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
        ? `${config.paymentGatewayName.trim() || '[NOMBRE DE LA PASARELA DE PAGOS]'} (Conectada)`
        : 'No conectada actualmente (la plataforma no procesa tarjetas ni pagos en línea en esta etapa)',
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
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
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
• Datos académicos dentro de la plataforma: cursos autorizados, participación en talleres, entregas, calificaciones, asistencia y constancias emitidas por {{COMMERCIAL_NAME}}.
• Evidencias de aceptación legal: versión aceptada de documentos legales, fecha/hora del servidor, declaración de mayoría de edad o datos del padre, madre o tutor (nombre y correo del tutor cuando el participante sea menor de edad) y estado explícito de consentimientos opcionales.

3. DATOS FINANCIEROS, PATRIMONIALES Y DATOS PERSONALES SENSIBLES
• Datos personales sensibles: {{COMMERCIAL_NAME}} NO solicita ni recopila datos personales sensibles (origen racial o étnico, estado de salud, información genética, creencias religiosas, filosóficas o morales, afiliación sindical, opiniones políticas o preferencia sexual). Solicitamos expresamente a las personas usuarias abstenerse de ingresar este tipo de información en formularios abiertos o en NEXUS AI Assistant.
• Datos financieros o patrimoniales: Actualmente la plataforma NO cuenta con pasarela de pagos en línea conectada ni recopila números de tarjeta bancaria. Si en una fase futura se habilitan pagos en línea o facturación fiscal (CFDI), los datos estrictamente necesarios se recabarán con consentimiento expreso previo y actualización de este Aviso. Los registros administrativos internos de comprobantes o becas se mantienen estrictamente aislados por titular y por la administración autorizada.

4. FINALIDADES DEL TRATAMIENTO (PRIMARIAS VS. SECUNDARIAS)
A) Finalidades Primarias (necesarias para la relación jurídica y prestación del servicio):
1. Verificar su identidad, autenticar su acceso mediante Google y asignar su portal autorizado conforme al control de acceso basado en roles (NEXUS CAMPUS, NEXUS FACULTY o administración).
2. Registrar, evaluar y dar seguimiento a sus solicitudes de inscripción en programas NEXUS 01 — STARTER, pre-registros de NEXUS WORKSHOPS y consultas institucionales.
3. Administrar su acceso a cursos autorizados, lecciones, materiales docentes, evaluaciones, calificaciones, sesiones LIVE y constancias internas de participación o finalización.
4. Mantener la seguridad de la plataforma, prevenir accesos no autorizados, conservar evidencias de aceptación legal y atender solicitudes de soporte o Derechos ARCO.
5. Verificar, cuando corresponda, la autorización de madre, padre o tutor legal respecto de personas menores de edad.

B) Finalidades Secundarias (NO son necesarias para el servicio — requieren consentimiento explícito y sin casillas premarcadas):
1. Enviar comunicaciones informativas, novedades sobre nuevos programas, convocatorias de talleres o invitaciones a eventos de {{COMMERCIAL_NAME}}.
2. Realizar encuestas voluntarias de calidad educativa y mejora de experiencia académica.

Mecanismo de negativa para finalidades secundarias: En ningún formulario existen casillas premarcadas para finalidades comerciales o promocionales. Si usted no marca la casilla opcional correspondiente, NO se registrará consentimiento promocional. Asimismo, puede manifestar su negativa o revocarla en cualquier momento enviando una solicitud en la sección "Contacto y Solicitudes de Privacidad" o al correo {{PRIVACY_EMAIL}}.

5. TRANSFERENCIAS Y ENCARGADOS DEL TRATAMIENTO (PROVEEDORES TECNOLÓGICOS)
{{COMMERCIAL_NAME}} no vende ni comercializa sus datos personales. Para operar técnicamente la plataforma, sus datos pueden ser tratados bajo figuras de remisión por proveedores tecnológicos que actúan como encargados del tratamiento:
• Google Firebase (Auth y Cloud Firestore): Conectado actualmente — autenticación con Google y almacenamiento en base de datos.
• Google Cloud Platform: Conectado actualmente — infraestructura en la nube y ejecución del servidor.
• Google Gemini API: Conectado actualmente — procesamiento en servidor de consultas enviadas voluntariamente a NEXUS AI Assistant.
• Proveedor de correo electrónico: {{EMAIL_PROVIDER_LINE}}.
• Pasarela de pagos: {{PAYMENT_GATEWAY_LINE}}.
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
      'Resumen ejecutivo de puesta a disposición inmediata antes de recabar datos personales en registro, inscripciones, contacto o workshops.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

RESPONSABLE DEL TRATAMIENTO
{{ENTITY_NAME}} (nombre comercial {{COMMERCIAL_NAME}}), con domicilio en {{ADDRESS}}, es responsable del tratamiento de los datos personales que nos proporcione a través de {{WEBSITE_URL}}.

FINALIDADES PRIMARIAS (NECESARIAS PARA EL SERVICIO)
Utilizaremos sus datos de identificación, contacto y seguimiento académico exclusivamente para:
• Autenticar su acceso seguro con Google y habilitar su portal correspondiente (NEXUS CAMPUS o NEXUS FACULTY).
• Registrar y dar seguimiento a sus solicitudes de inscripción en programas iniciales, pre-registros de workshops y consultas de contacto.
• Gestionar cursos autorizados, evaluaciones, materiales docentes, constancias internas y evidencias de aceptación legal.
• Atender solicitudes de soporte y el ejercicio de sus Derechos ARCO.

FINALIDADES SECUNDARIAS (OPCIONALES)
De manera adicional, y ÚNICAMENTE si usted marca de forma libre y voluntaria la casilla correspondiente (nunca premarcada), podremos utilizar su correo electrónico para enviarle novedades de programas, talleres o eventos de {{COMMERCIAL_NAME}}. La negativa para estas finalidades secundarias no afecta su acceso ni inscripción en la plataforma.

DATOS SENSIBLES Y PAGOS
No solicitamos datos personales sensibles ni procesamos tarjetas bancarias en línea actualmente. Por favor no comparta datos sensibles ni bancarios en formularios abiertos o en el asistente de IA.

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
      'Reglas generales de acceso a la plataforma NEXUS ACADEMY, cuentas Google, roles RBAC, reglas para menores de edad, límites de responsabilidad y jurisdicción en México.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. OBJETO Y ACEPTACIÓN
Los presentes Términos y Condiciones regulan el acceso y uso de la plataforma educativa digital {{COMMERCIAL_NAME}}, operada por {{ENTITY_NAME}}, con domicilio en {{ADDRESS}} y correo de soporte {{SUPPORT_EMAIL}}. Al crear o utilizar una cuenta, o al marcar la casilla de aceptación expresa en los flujos habilitados, la persona usuaria acepta sujetarse a estos Términos y a las políticas complementarias vigentes.

2. ELEGIBILIDAD Y REGLAS PARA MENORES DE EDAD
• El uso contractual de la plataforma y la aceptación de obligaciones jurídicas están reservados a personas mayores de 18 años con plena capacidad legal conforme a la legislación mexicana.
• Participación de menores de edad: Las personas menores de 18 años NO pueden aceptar contratos educativos ni realizar compras por cuenta propia. Su registro o solicitud requiere expresamente la intervención, verificación de identidad y autorización previa de su madre, padre o tutor legal, quien asumirá la responsabilidad legal y la supervisión de su participación académica.
• {{COMMERCIAL_NAME}} se reserva el derecho de suspender cualquier cuenta o solicitud en la que no pueda acreditarse la autorización del padre, madre o tutor cuando corresponda.

3. CUENTAS, AUTENTICACIÓN Y CONTROL DE ROLES
El acceso a los portales privados se realiza mediante autenticación única con cuenta verificada de Google. Cada usuario recibe un rol verificado por el servidor (Estudiante en NEXUS CAMPUS, Docente autorizado en NEXUS FACULTY o Administración exclusiva). Queda estrictamente prohibido intentar modificar, eludir o suplantar roles, credenciales o permisos de acceso.

4. NATURALEZA DEL CATÁLOGO INICIAL Y TRANSPARENCIA
El catálogo inicial NEXUS 01 — STARTER se ofrece como formación digital introductoria para el público general. La plataforma informa de manera transparente que los programas iniciales no constituyen educación superior con RVOE ni otorgan grados académicos oficiales. Consulte la Política de Certificados y Constancias para conocer el alcance exacto de las constancias emitidas.

5. PROPIEDAD INTELECTUAL Y CONDUCTA
Todo el software, diseño, marca, textos, materiales, lecciones y recursos están protegidos por la Política de Propiedad Intelectual. El comportamiento dentro de cursos, evaluaciones y sesiones LIVE se rige por la Política de Uso Aceptable.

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
      'Marco contractual para inscripciones, requisitos de acceso, modalidades, duración, acceso al contenido, evaluación, conducta, responsabilidades, cancelaciones, reembolsos y soporte.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. PROCESO DE INSCRIPCIÓN Y PERFECCIONAMIENTO
La solicitud de inscripción registrada en la sección "Inscripciones" constituye una postulación o solicitud de ingreso sujeta a validación operativa por parte de {{ENTITY_NAME}} ({{COMMERCIAL_NAME}}). La habilitación del programa se perfecciona únicamente cuando la administración aprueba la solicitud y autoriza el curso dentro del portal personal NEXUS CAMPUS del estudiante.

2. REQUISITOS DE ACCESO TÉCNICOS Y ACADÉMICOS
• Académicos: Los programas del catálogo inicial NEXUS 01 — STARTER están diseñados para público general sin conocimientos previos, salvo indicación específica en la ficha de cada curso.
• Técnicos: Cuenta de correo verificada compatible con Google Auth, conexión estable a internet, navegador web actualizado y equipo con audio/video para sesiones en vivo cuando aplique.
• Capacidad legal y menores de edad: Las personas menores de 18 años requieren aceptación y autorización expresa de su madre, padre o tutor legal para formalizar cualquier inscripción o contratación futura.

3. MODALIDADES Y DURACIÓN DE LOS PROGRAMAS
Los programas pueden impartirse en las modalidades indicadas en su ficha académica (En vivo síncrono, Híbrido interactivo, A tu ritmo guiado o Laboratorio intensivo). La duración en semanas y horas totales propuestas tiene carácter orientativo para el catálogo inicial y se confirmará de manera específica en cada cohorte autorizada antes de perfeccionar cualquier contratación de pago.

4. ACCESO AL CONTENIDO DIGITAL
Una vez autorizado un curso, el estudiante obtiene acceso personal, intransferible y no exclusivo al temario, lecciones publicadas, materiales docentes, evaluaciones y calendario LIVE dentro de NEXUS CAMPUS durante la vigencia de la cohorte o membresía aplicable ([DEFINIR PLAZO DE PERMANENCIA POST-CURSO EN REVISIÓN JURÍDICA]).

5. REGLAS DE EVALUACIÓN Y SEGUIMIENTO ACADÉMICO
Los docentes asignados en NEXUS FACULTY publican las evaluaciones, criterios de calificación, fechas de entrega y retroalimentación correspondiente. Para optar a constancias de finalización, el estudiante deberá cumplir los criterios mínimos de avance, entrega y evaluación establecidos en el programa.

6. CONDUCTA DEL ESTUDIANTE Y RESPONSABILIDADES DEL PROVEEDOR
• Conducta del estudiante: Mantener respeto hacia docentes y compañeros, respetar la autoría intelectual en entregas y evaluaciones, proteger sus credenciales de acceso y abstenerse de grabar o redistribuir sesiones o materiales sin autorización escrita.
• Responsabilidades del proveedor ({{ENTITY_NAME}}): Brindar acceso al entorno digital autorizado, mantener la confidencialidad de los datos personales y calificaciones, informar con claridad los alcances del programa y atender incidencias técnicas a través de {{SUPPORT_EMAIL}}.

7. CANCELACIONES, REEMBOLSOS Y SOPORTE
• Antes de la aprobación de una solicitud de inscripción sin costo, el aspirante puede cancelar directamente su solicitud en NEXUS CAMPUS o Inscripciones.
• Cuando se habiliten programas con contraprestación económica, las cancelaciones y reembolsos se regirán por la "Política de Pagos, Cancelaciones y Reembolsos" y por las disposiciones aplicables de la Ley Federal de Protección al Consumidor en México.
• Canal de soporte académico y técnico: {{SUPPORT_EMAIL}} | Teléfono: {{PHONE}} | Horario de atención: [DEFINIR HORARIO OFICIAL EN MÉXICO].

8. SUSPENSIÓN O TERMINACIÓN DE CUENTAS
{{COMMERCIAL_NAME}} podrá suspender temporal o definitivamente el acceso de un estudiante ante incumplimientos graves de la Política de Uso Aceptable, fraude académico reiterado, vulneración de propiedad intelectual o falsedad en la autorización de tutor legal en casos de menores de edad, notificando el motivo al correo registrado.`,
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
      'Declaración transparente sobre la ausencia actual de pasarela de pagos en línea y reglas editables sobre pagos futuros, CFDI, cancelaciones, reembolsos y autorización para menores.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. TRANSPARENCIA SOBRE EL ESTADO ACTUAL DE PAGOS
En la etapa actual del catálogo inicial NEXUS 01 — STARTER:
• {{COMMERCIAL_NAME}} NO publica precios cerrados ni cuenta con una pasarela de pagos en línea conectada (Estado actual de pasarela: {{PAYMENT_GATEWAY_LINE}}).
• El envío de una solicitud de inscripción en la plataforma NO genera cargos automáticos ni solicita números de tarjeta bancaria.
• Las reglas detalladas a continuación constituyen el marco normativo preliminar aplicable una vez que {{ENTITY_NAME}} (RFC: {{RFC}}) habilite modalidades de pago, membresías o checkout en línea, previa validación jurídica y publicación definitiva.

2. PRECIOS, MONEDA Y MÉTODOS DE PAGO (CUANDO SE HABILITE CHECKOUT)
• Todos los precios que lleguen a ofrecerse en México se exhibirán de manera clara, total y transparente en [DEFINIR MONEDA PRINCIPAL — EJ. MXN / USD], especificando impuestos aplicables conforme a la Ley Federal de Protección al Consumidor (LFPC).
• Los métodos de pago habilitados se mostrarán expresamente antes de confirmar cualquier transacción. Ningún pago se considerará confirmado hasta recibir comprobante oficial del procesador autorizado o validación administrativa.

3. PROHIBICIÓN DE COMPRAS POR MENORES SIN AUTORIZACIÓN
Las personas menores de 18 años NO están autorizadas para realizar compras, suscribir membresías ni ingresar medios de pago por cuenta propia. Toda contratación económica relacionada con un participante menor de edad deberá realizarse directamente por su madre, padre o tutor legal debidamente identificado.

4. FACTURACIÓN ELECTRÓNICA (CFDI EN MÉXICO)
Una vez habilitados los cobros comerciales por {{ENTITY_NAME}} (RFC: {{RFC}}), la persona usuaria podrá solicitar su Comprobante Fiscal Digital por Internet (CFDI) dentro de [DEFINIR PLAZO FISCAL — EJ. EL MES CALENDARIO DEL PAGO] proporcionando su Constancia de Situación Fiscal y uso de CFDI en el canal {{SUPPORT_EMAIL}}.

5. CANCELACIONES Y POLÍTICA DE REEMBOLSOS (PARÁMETROS A VALIDAR POR REVISIÓN JURÍDICA)
• Solicitudes gratuitas o en revisión: Pueden cancelarse en cualquier momento sin penalización desde NEXUS CAMPUS.
• Contratos de pago futuros — Derecho de revocación y reembolsos: [DEFINIR PLAZO DE REEMBOLSO — EJ. 5 DÍAS HÁBILES CONFORME AL ART. 56 LFPC CUANDO APLIQUE, O CONDICIONES PROPORCIONALES SI YA SE CONSUMIÓ CONTENIDO DIGITAL / SESIONES EN VIVO].
• Membresías recurrentes futuras: La cancelación de renovación podrá solicitarse antes de la siguiente fecha de corte sin cargos futuros; [DEFINIR REGLA PARA PERIODOS EN CURSO EN REVISIÓN JURÍDICA].
• Procedimiento de reembolso: Enviar solicitud a {{SUPPORT_EMAIL}} con folio de pago y correo de registro. Los reembolsos aprobados se devolverán al mismo medio de pago dentro de [DEFINIR PLAZO BANCARIO — EJ. 5 A 15 DÍAS HÁBILES].`,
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
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. ¿QUÉ SON LAS COOKIES Y EL ALMACENAMIENTO LOCAL?
Las cookies, el almacenamiento local (localStorage / IndexedDB) y tecnologías similares son pequeños archivos o registros que el navegador guarda para permitir el funcionamiento seguro de una aplicación web, recordar sesiones autenticadas y mantener la navegación operativa.

2. TECNOLOGÍAS REALMENTE UTILIZADAS ACTUALMENTE EN {{COMMERCIAL_NAME}}
Con apego estricto a la transparencia tecnológica, declaramos únicamente lo que se encuentra realmente conectado en la plataforma:
• Tecnologías estrictamente necesarias (Activas): Google Firebase Authentication utiliza mecanismos locales del navegador (IndexedDB / tokens de sesión temporales) estrictamente indispensables para autenticar su cuenta de Google, verificar su rol autorizado en el servidor y proteger los portales privados contra accesos no autorizados.
• Cookies publicitarias, de perfilado o retargeting: NO se utilizan actualmente.
• Herramientas de analítica externa: {{ANALYTICS_LINE}}.

3. CAMBIOS FUTUROS Y CONSENTIMIENTO
En caso de que {{ENTITY_NAME}} incorpore en el futuro cookies no esenciales (por ejemplo, medición estadística de terceros o personalización), esta política será actualizada y se habilitará un mecanismo de configuración granular sin opciones comerciales premarcadas antes de activar dichas tecnologías.

4. GESTIÓN Y DESACTIVACIÓN DESDE SU NAVEGADOR
Usted puede configurar su navegador (Chrome, Safari, Firefox, Edge u otros) para bloquear o eliminar cookies y almacenamiento local en cualquier momento. Tenga en cuenta que deshabilitar las tecnologías estrictamente necesarias de autenticación puede impedir el inicio de sesión seguro en NEXUS CAMPUS o NEXUS FACULTY.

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
      'Titularidad de contenidos educativos, marca NEXUS ACADEMY, licencias permitidas para estudiantes y docentes, prohibiciones de redistribución y canal de reportes.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. TITULARIDAD DE DERECHOS Y CONTENIDOS PROTEGIDOS
Todos los contenidos originales creados, licenciados o dispuestos en {{COMMERCIAL_NAME}} son propiedad de {{ENTITY_NAME}} o de sus respectivos titulares licenciantes y se encuentran protegidos por la Ley Federal del Derecho de Autor, la Ley Federal de Protección a la Propiedad Industrial de México y tratados internacionales aplicables. Esto incluye de manera enunciativa más no limitativa:
• Videos, grabaciones de clases y sesiones LIVE.
• Lecciones escritas, temarios, metodologías y guías académicas.
• Materiales didácticos, ejercicios prácticos, evaluaciones y rúbricas.
• Presentaciones, interfaces, diseños gráficos y recursos descargables.
• La marca y denominación {{COMMERCIAL_NAME}}, logotipos, signos distintivos e identidad visual ([ESTADO DE REGISTRO ANTE IMPI — PENDIENTE DE VALIDAR Y COMPLETAR]).

2. LICENCIA DE USO PERMITIDA A ESTUDIANTES
Mientras su acceso a un programa se encuentre activo y autorizado en NEXUS CAMPUS, {{ENTITY_NAME}} concede al estudiante una licencia limitada, personal, revocable, no exclusiva y no transferible para visualizar y descargar los recursos expresamente marcados como descargables únicamente para su estudio y aprendizaje individual.
Queda estrictamente prohibido al estudiante:
• Grabar, copiar, revender, sublicenciar, publicar o distribuir lecciones, videos, presentaciones o recursos en sitios de terceros, redes sociales o grupos de mensajería.
• Compartir su cuenta o credenciales de acceso con terceros.
• Realizar extracción automatizada (scraping) o entrenamiento masivo de modelos con contenidos propietarios de la plataforma.

3. LICENCIA Y MATERIALES PUBLICADOS POR DOCENTES (NEXUS FACULTY)
Los docentes autorizados en NEXUS FACULTY podrán subir y publicar guías, lecciones, evaluaciones y materiales únicamente en los cursos que tengan formalmente asignados. El docente declara contar con los derechos o autorizaciones necesarias sobre cualquier material que incorpore, sin infringir derechos de terceros. Los términos específicos de titularidad o licencia de obra docente se regirán por el contrato independiente celebrado entre el docente y {{ENTITY_NAME}} ([VINCULAR CONTRATO DE PRESTACIÓN DE SERVICIOS DOCENTES EN REVISIÓN JURÍDICA]).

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
      'Normas de convivencia en sesiones y foros, integridad académica, prohibición de acceso no autorizado o evasión de controles de seguridad y medidas disciplinarias.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. PROPÓSITO
Esta Política establece las reglas de conducta obligatorias para todas las personas que acceden al sitio público, NEXUS CAMPUS, NEXUS FACULTY, NEXUS WORKSHOPS y NEXUS AI Assistant dentro de {{COMMERCIAL_NAME}}.

2. CONDUCTAS ESPERADAS EN LA COMUNIDAD ACADÉMICA
• Trato respetuoso, incluyente y profesional hacia estudiantes, docentes y equipo administrativo en clases, sesiones LIVE, evaluaciones y mensajes.
• Honestidad e integridad académica en trabajos, quizzes y entregas prácticas.
• Uso responsable y veraz de los formularios de admisión, contacto y privacidad.

3. CONDUCTAS ESTRICTAMENTE PROHIBIDAS
• Intentar acceder a portales, cursos, datos financieros o información personal de otros usuarios, o evadir controles de seguridad y roles (RBAC).
• Suplantar la identidad de otra persona, declararse falsamente mayor de edad o falsificar autorizaciones de padre, madre o tutor.
• Publicar o transmitir contenido ilegal, discriminatorio, difamatorio, acosador, malicioso o que vulnere derechos de terceros.
• Introducir código malicioso, realizar ataques de denegación de servicio, automatización abusiva de solicitudes o manipulación de APIs.
• Grabar o difundir la imagen o voz de otros participantes o docentes en sesiones LIVE sin consentimiento expreso.

4. MEDIDAS CORRECTIVAS Y SUSPENSIÓN DE CUENTAS
Ante el incumplimiento de esta Política, {{ENTITY_NAME}} podrá aplicar, según la gravedad del caso: advertencia formal, retiro de contenido infractor, suspensión temporal de la cuenta o cancelación definitiva de acceso, dejando registro auditable de la medida administrativa. Los reportes de conducta pueden enviarse a {{SUPPORT_EMAIL}}.`,
  },
  {
    slug: 'aviso-inteligencia-artificial',
    orderIndex: 9,
    title: 'Aviso de Uso de Inteligencia Artificial (NEXUS AI)',
    shortTitle: 'Uso de IA (NEXUS AI)',
    category: 'IA, Constancias y Atención ARCO',
    status: 'draft',
    currentVersion: '0.1-draft',
    summary:
      'Transparencia sobre NEXUS AI Assistant: naturaleza automatizada, limitaciones, qué información procesa, datos que NO deben compartirse y cómo solicitar atención humana.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. NATURALEZA AUTOMATIZADA DE NEXUS AI ASSISTANT
NEXUS AI Assistant es un sistema automatizado de orientación académica impulsado por modelos de lenguaje (Google Gemini API) operado desde el servidor de {{COMMERCIAL_NAME}}. Sus respuestas se generan de manera automatizada en tiempo real y NO sustituyen a un asesor humano, docente, ni asesoría legal, médica, fiscal o financiera profesional.

2. LIMITACIONES DEL SISTEMA
• Aunque NEXUS AI está instruido para responder estrictamente con base en el catálogo institucional de {{COMMERCIAL_NAME}}, los sistemas de inteligencia artificial generativa pueden presentar imprecisiones, omisiones o interpretaciones incompletas.
• Las respuestas de NEXUS AI tienen carácter exclusivamente informativo y orientativo. No constituyen ofertas contractuales vinculantes, garantías de admisión, confirmación de pagos ni acreditaciones oficiales.
• En caso de discrepancia entre una respuesta del asistente y los documentos publicados en el Centro Legal o confirmados por la administración, prevalecerán siempre los documentos oficiales y confirmaciones administrativas.

3. QUÉ INFORMACIÓN PUEDE PROCESAR
El asistente procesa únicamente el texto de la consulta que usted escribe y el historial breve de la conversación activa para generar una respuesta contextualizada. La comunicación hacia el proveedor de modelo de IA (Google Gemini API) se realiza a través del servidor backend de la plataforma.

4. QUÉ DATOS NO DEBEN COMPARTIRSE CON NEXUS AI
Por su seguridad y privacidad, NO ingrese ni comparta en el chat de NEXUS AI:
• Datos personales sensibles (salud, diagnósticos, religión, orientación política o sexual, origen étnico).
• Datos bancarios, números de tarjeta, NIP, contraseñas o claves de acceso.
• Documentos oficiales de identidad (INE, pasaporte, CURP, acta de nacimiento, RFC completo).
• Información personal identificable de terceras personas o de menores de edad.

5. CÓMO SOLICITAR ATENCIÓN HUMANA
Si prefiere hablar directamente con una persona del equipo de {{COMMERCIAL_NAME}}, requiere aclaración contractual, soporte académico o desea ejercer sus Derechos ARCO, puede acudir en cualquier momento a:
• Sección "Contacto" de la plataforma (formulario respaldado con folio).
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
      'Transparencia educativa: alcance real de constancias internas de participación o finalización de NEXUS ACADEMY y aclaración expresa de ausencia de RVOE o grados oficiales.',
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. DECLARACIÓN EXPRESA DE TRANSPARENCIA EDUCATIVA
En cumplimiento del deber de información veraz, clara y comprobable frente a los estudiantes y consumidores en México:
• {{COMMERCIAL_NAME}} ({{ENTITY_NAME}}) es una academia digital de formación privada y continua.
• Los cursos, talleres y programas del catálogo NEXUS 01 — STARTER NO cuentan con Reconocimiento de Validez Oficial de Estudios (RVOE) ante la Secretaría de Educación Pública (SEP) ni ante autoridades educativas estatales o federales.
• Los documentos que emite {{COMMERCIAL_NAME}} NO constituyen títulos profesionales, cédulas, diplomas universitarios con validez oficial ni grados académicos de licenciatura, especialidad, maestría o doctorado.
• {{COMMERCIAL_NAME}} nunca declarará acreditaciones, registros ante STPS/DC-3 u organismos certificadores externos salvo que cuente con registro verificable vigente y lo indique expresamente en la ficha oficial del programa correspondiente.

2. QUÉ DOCUMENTOS SÍ PUEDE EMITIR {{COMMERCIAL_NAME}}
Conforme a sus propios programas y criterios internos de evaluación, {{COMMERCIAL_NAME}} podrá emitir:
• Constancias de participación: Acreditan la asistencia o participación en un taller, seminario o actividad formativa específica.
• Constancias o certificados privados de finalización: Acreditan que el estudiante completó el programa interno correspondiente y cumplió los criterios de evaluación establecidos por la academia y el docente asignado.

3. REQUISITOS, VERIFICACIÓN Y REVOCACIÓN
• Cada constancia emitida dentro de la plataforma cuenta con un código interno de verificación asignado por la administración de {{COMMERCIAL_NAME}} y visible en el perfil NEXUS CAMPUS del titular.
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
    changeSummary: 'Borrador inicial generado para revisión jurídica antes de publicación.',
    requiresLegalReview: true,
    updatedBy: 'Sistema Legal NEXUS (Borrador)',
    content: `ESTATUS DEL DOCUMENTO: DRAFT — PENDIENTE DE REVISIÓN JURÍDICA.

1. CANALES DE ATENCIÓN DE PRIVACIDAD
Responsable del tratamiento: {{ENTITY_NAME}} ({{COMMERCIAL_NAME}})
Departamento / Responsable de Datos Personales: {{DATA_OFFICER}}
Correo oficial de privacidad y Derechos ARCO: {{PRIVACY_EMAIL}}
Correo de soporte general y atención humana: {{SUPPORT_EMAIL}}
Domicilio para notificaciones en México: {{ADDRESS}}
Teléfono de atención: {{PHONE}}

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
