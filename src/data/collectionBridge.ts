export type CollectionCourseCode =
  | 'NX-AI-101'
  | 'NX-ED-101'
  | 'NX-DS-101'
  | 'NX-MP-101'
  | 'NX-BI-103'
  | 'NX-BI-102'
  | 'NX-WR-101'
  | 'NX-AV-101';

export interface CollectionCourseBridge {
  collectionCode: CollectionCourseCode;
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
}

export const COURSE_PRICE_MXN = 250;
export const COURSE_PRICE_LABEL = '$250 MXN';

export const COLLECTION_COURSE_BRIDGES: CollectionCourseBridge[] = [
  {
    collectionCode: 'NX-AI-101',
    catalogCourseId: 'ai-intro-ia-cero',
    catalogCode: 'NX-AI-101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    schoolName: 'NEXUS AI & Technology',
    schoolId: 'ai-technology',
    accentHex: '#00E5FF',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-ED-101',
    catalogCourseId: 'edu-tecnicas-estudio',
    catalogCode: 'NX-ED-101',
    title: 'Técnicas de Estudio y Aprendizaje Efectivo',
    schoolName: 'NEXUS Education & Human Development',
    schoolId: 'education-human',
    accentHex: '#A855F7',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-DS-101',
    catalogCourseId: 'des-intro-diseno-grafico',
    catalogCode: 'NX-DS-101',
    title: 'Fundamentos del Diseño Gráfico desde Cero',
    schoolName: 'NEXUS Design & Creative',
    schoolId: 'design-creative',
    accentHex: '#C83DFF',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-MP-101',
    catalogCourseId: 'med-edicion-principiantes',
    catalogCode: 'NX-MP-101',
    title: 'Creación de Videos Digitales desde Cero',
    schoolName: 'NEXUS Media & Production',
    schoolId: 'media-production',
    accentHex: '#38BDF8',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-BI-103',
    catalogCourseId: 'biz-marketing-principiantes',
    catalogCode: 'NX-BI-103',
    title: 'Marketing Digital para Principiantes',
    schoolName: 'NEXUS Business & Innovation',
    schoolId: 'business-innovation',
    accentHex: '#34D399',
    totalModules: 6,
    durationHours: 12,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-BI-102',
    catalogCourseId: 'biz-emprendimiento-digital',
    catalogCode: 'NX-BI-102',
    title: 'Emprendimiento Digital desde Cero',
    schoolName: 'NEXUS Business & Innovation',
    schoolId: 'business-innovation',
    accentHex: '#10B981',
    totalModules: 5,
    durationHours: 10,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-WR-101',
    catalogCourseId: 'med-novelas-con-ia',
    catalogCode: 'NX-WR-101',
    title: 'Creación de Novelas con Inteligencia Artificial',
    schoolName: 'NEXUS Media & Production',
    schoolId: 'media-production',
    accentHex: '#C83DFF',
    totalModules: 5,
    durationHours: 10,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
  {
    collectionCode: 'NX-AV-101',
    catalogCourseId: 'med-videos-ia-cero',
    catalogCode: 'NX-AV-101',
    title: 'Creación de Videos con Inteligencia Artificial',
    schoolName: 'NEXUS Media & Production · AI & Technology',
    schoolId: 'media-production',
    accentHex: '#00E5FF',
    totalModules: 5,
    durationHours: 10,
    priceMxn: COURSE_PRICE_MXN,
    priceLabel: COURSE_PRICE_LABEL,
  },
];

export function isValidCollectionCourseCode(value: string): value is CollectionCourseCode {
  return COLLECTION_COURSE_BRIDGES.some((item) => item.collectionCode === value);
}

export function getBridgeByCollectionCode(code: string): CollectionCourseBridge | null {
  return (
    COLLECTION_COURSE_BRIDGES.find(
      (item) => item.collectionCode === code.toUpperCase()
    ) ?? null
  );
}

export function getBridgeByCatalogCourseId(courseId: string): CollectionCourseBridge | null {
  return (
    COLLECTION_COURSE_BRIDGES.find((item) => item.catalogCourseId === courseId) ?? null
  );
}
