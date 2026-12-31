export type CollectionCourseCode =
  | 'NX-AI-101'
  | 'NX-NV-101'
  | 'NX-DS-101'
  | 'NX-MP-101'
  | 'NX-BI-103'
  | 'NX-BI-102'
  | 'NX-WR-101'
  | 'NX-AV-101'
  | 'NX-TK-101'
  | 'NX-LR-101'
  | 'NX-EV-101'
  | 'NX-SA-101'
  | 'NX-AC-101';

export interface CollectionCourseBridge {
  /** Internal canonical storage key (preserved for 100% Firestore backward compatibility) */
  collectionCode: CollectionCourseCode;
  /** Official visible AULEVORA program code (AU-*) */
  officialCode: string;
  catalogCourseId: string;
  catalogCode: string;
  title: string;
  schoolName: string;
  schoolId:
    | 'ai-technology'
    | 'education-human'
    | 'design-creative'
    | 'media-production'
    | 'business-innovation';
  accentHex: string;
  totalModules: number;
  durationHours: number;
  priceMxn: number;
  priceLabel: string;
  modalityLabel: string;
}

export const COURSE_PRICE_MXN = 250;
export const COURSE_PRICE_LABEL = '$250 MXN';
export const COURSE_MODALITY_LABEL = '100 % Asíncrona';

export const COLLECTION_COURSE_BRIDGES: CollectionCourseBridge[] = [
  {
    collectionCode: 'NX-AI-101',
    officialCode: 'AU-AI-101',
    catalogCourseId: 'ai-intro-ia-cero',
    catalogCode: 'AU-AI-101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    schoolName: 'AULEVORA AI & Technology',
    schoolId: 'ai-technology',
    accentHex: '#7653D6',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-NV-101',
    officialCode: 'AU-NV-101',
    catalogCourseId: 'med-micro-novelas-ia',
    catalogCode: 'AU-NV-101',
    title: 'Producción de Micro-Novelas y Series Virales con IA (Formato Episódico)',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#0EA5E9',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-DS-101',
    officialCode: 'AU-DS-101',
    catalogCourseId: 'des-intro-diseno-grafico',
    catalogCode: 'AU-DS-101',
    title: 'Fundamentos del Diseño Gráfico desde Cero',
    schoolName: 'AULEVORA Design & Creative',
    schoolId: 'design-creative',
    accentHex: '#00B8D9',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-EV-101',
    officialCode: 'AU-EV-101',
    catalogCourseId: 'med-fotografia-digital',
    catalogCode: 'AU-EV-101',
    title: 'Fotografía Digital: Técnica, Composición y Revelado Profesional',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#F59E0B',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-AC-101',
    officialCode: 'AU-AC-101',
    catalogCourseId: 'med-stop-motion-ia',
    catalogCode: 'AU-AC-101',
    title: 'Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#D97706',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-SA-101',
    officialCode: 'AU-SA-101',
    catalogCourseId: 'med-series-animadas-ia',
    catalogCode: 'AU-SA-101',
    title: 'Creación de Series Animadas con IA para Redes Sociales',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#F97316',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-MP-101',
    officialCode: 'AU-MP-101',
    catalogCourseId: 'med-edicion-principiantes',
    catalogCode: 'AU-MP-101',
    title: 'Creación de Videos Digitales desde Cero',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#0284C7',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-BI-103',
    officialCode: 'AU-BI-103',
    catalogCourseId: 'biz-marketing-principiantes',
    catalogCode: 'AU-BI-103',
    title: 'Marketing Digital para Principiantes',
    schoolName: 'AULEVORA Business & Innovation',
    schoolId: 'business-innovation',
    accentHex: '#059669',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-BI-102',
    officialCode: 'AU-BI-102',
    catalogCourseId: 'biz-emprendimiento-digital',
    catalogCode: 'AU-BI-102',
    title: 'Emprendimiento Digital desde Cero',
    schoolName: 'AULEVORA Business & Innovation',
    schoolId: 'business-innovation',
    accentHex: '#0D9488',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-WR-101',
    officialCode: 'AU-WR-101',
    catalogCourseId: 'med-novelas-con-ia',
    catalogCode: 'AU-WR-101',
    title: 'Escritura de Novelas de Ficción con Inteligencia Artificial',
    schoolName: 'AULEVORA Media & Production',
    schoolId: 'media-production',
    accentHex: '#C83DFF',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-AV-101',
    officialCode: 'AU-AV-101',
    catalogCourseId: 'med-videos-ia-cero',
    catalogCode: 'AU-AV-101',
    title: 'Creación de Videos con Inteligencia Artificial',
    schoolName: 'AULEVORA Media & Production · AI & Technology',
    schoolId: 'media-production',
    accentHex: '#7653D6',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-TK-101',
    officialCode: 'AU-TK-101',
    catalogCourseId: 'ai-tiktok-ia',
    catalogCode: 'AU-TK-101',
    title: 'Creación de Contenido para TikTok con Inteligencia Artificial',
    schoolName: 'AULEVORA AI & Technology',
    schoolId: 'ai-technology',
    accentHex: '#EC4899',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
  {
    collectionCode: 'NX-LR-101',
    officialCode: 'AU-LR-101',
    catalogCourseId: 'lit-literatura-redaccion-ia',
    catalogCode: 'AU-LR-101',
    title: 'Literatura y Redacción Creativa con Inteligencia Artificial',
    schoolName: 'AULEVORA Education & Human Development',
    schoolId: 'education-human',
    accentHex: '#8B5CF6',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
    modalityLabel: COURSE_MODALITY_LABEL,
  },
];

export function toInternalCollectionCode(code: string): CollectionCourseCode | null {
  const upper = code.trim().toUpperCase();
  const normalized = upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper;
  const found = COLLECTION_COURSE_BRIDGES.find((item) => item.collectionCode === normalized);
  return found ? found.collectionCode : null;
}

export function toOfficialAuCode(code: string): string {
  const upper = code.trim().toUpperCase();
  if (upper.startsWith('NX-')) return `AU-${upper.slice(3)}`;
  return upper;
}

export function isValidCollectionCourseCode(value: string): value is CollectionCourseCode {
  return COLLECTION_COURSE_BRIDGES.some((item) => item.collectionCode === value);
}

export function getBridgeByCollectionCode(code: string): CollectionCourseBridge | null {
  const internal = toInternalCollectionCode(code);
  if (!internal) return null;
  return COLLECTION_COURSE_BRIDGES.find((item) => item.collectionCode === internal) ?? null;
}

export function getBridgeByCatalogCourseId(courseId: string): CollectionCourseBridge | null {
  return (
    COLLECTION_COURSE_BRIDGES.find((item) => item.catalogCourseId === courseId) ?? null
  );
}
