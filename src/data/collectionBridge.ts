export type CollectionCourseCode =
  | 'NX-AI-101'
  | 'NX-ED-101'
  | 'NX-DS-101'
  | 'NX-MP-101'
  | 'NX-BI-103';

export interface CollectionCourseBridge {
  collectionCode: CollectionCourseCode;
  catalogCourseId: string;
  catalogCode: string;
  title: string;
  schoolName: string;
  accentHex: string;
  totalModules: number;
  durationHours: number;
}

export const COLLECTION_COURSE_BRIDGES: CollectionCourseBridge[] = [
  {
    collectionCode: 'NX-AI-101',
    catalogCourseId: 'ai-intro-ia-cero',
    catalogCode: 'NX-AI-0101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    schoolName: 'NEXUS AI & Technology',
    accentHex: '#00E5FF',
    totalModules: 6,
    durationHours: 12,
  },
  {
    collectionCode: 'NX-ED-101',
    catalogCourseId: 'edu-tecnicas-estudio',
    catalogCode: 'NX-ED-0101',
    title: 'Técnicas de Estudio y Aprendizaje Efectivo',
    schoolName: 'NEXUS Education & Human Development',
    accentHex: '#A855F7',
    totalModules: 6,
    durationHours: 12,
  },
  {
    collectionCode: 'NX-DS-101',
    catalogCourseId: 'des-intro-diseno-grafico',
    catalogCode: 'NX-DS-0101',
    title: 'Fundamentos del Diseño Gráfico desde Cero',
    schoolName: 'NEXUS Design & Creative',
    accentHex: '#C83DFF',
    totalModules: 6,
    durationHours: 12,
  },
  {
    collectionCode: 'NX-MP-101',
    catalogCourseId: 'med-videos-ia-cero',
    catalogCode: 'NX-MD-0101',
    title: 'Creación de Videos Digitales desde Cero',
    schoolName: 'NEXUS Media & Production',
    accentHex: '#FF3B7F',
    totalModules: 6,
    durationHours: 12,
  },
  {
    collectionCode: 'NX-BI-103',
    catalogCourseId: 'biz-marketing-principiantes',
    catalogCode: 'NX-BI-0103',
    title: 'Marketing Digital para Principiantes',
    schoolName: 'NEXUS Business & Innovation',
    accentHex: '#34D399',
    totalModules: 6,
    durationHours: 12,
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
