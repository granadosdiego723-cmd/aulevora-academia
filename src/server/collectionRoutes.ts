import type { Express } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COLLECTION_ROOT = path.resolve(__dirname, '../../docs/primera-coleccion');

const ORDERED_COURSE_CODES = [
  'NX-AI-101',
  'NX-ED-101',
  'NX-DS-101',
  'NX-MP-101',
  'NX-BI-103',
] as const;

type CollectionCourseCode = (typeof ORDERED_COURSE_CODES)[number];

const ALLOWED_DOC_KEYS = [
  '00_MANUAL_GENERAL',
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  '07_EVALUACIONES_Y_PROYECTO',
  '08_GLOSARIO_Y_BIBLIOGRAFIA',
] as const;

type CollectionDocKey = (typeof ALLOWED_DOC_KEYS)[number];

const SCHOOL_ACCENTS: Record<CollectionCourseCode, { accentHex: string; schoolId: string }> = {
  'NX-AI-101': { accentHex: '#00E5FF', schoolId: 'ai-technology' },
  'NX-ED-101': { accentHex: '#A78BFA', schoolId: 'education-human' },
  'NX-DS-101': { accentHex: '#C83DFF', schoolId: 'design-creative' },
  'NX-MP-101': { accentHex: '#38BDF8', schoolId: 'media-production' },
  'NX-BI-103': { accentHex: '#34D399', schoolId: 'business-innovation' },
};

const DOC_LABELS: Record<CollectionDocKey, string> = {
  '00_MANUAL_GENERAL': 'Manual general y mapa curricular',
  '01_MODULO_1': 'Módulo 1',
  '02_MODULO_2': 'Módulo 2',
  '03_MODULO_3': 'Módulo 3',
  '04_MODULO_4': 'Módulo 4',
  '05_MODULO_5': 'Módulo 5',
  '06_MODULO_6': 'Módulo 6',
  '07_EVALUACIONES_Y_PROYECTO': 'Diagnóstico, proyecto, rúbrica y examen final',
  '08_GLOSARIO_Y_BIBLIOGRAFIA': 'Glosario y bibliografía verificada',
};

function isAllowedCourseCode(value: string): value is CollectionCourseCode {
  return (ORDERED_COURSE_CODES as readonly string[]).includes(value);
}

function isAllowedDocKey(value: string): value is CollectionDocKey {
  return (ALLOWED_DOC_KEYS as readonly string[]).includes(value);
}

function readCourseSchema(code: CollectionCourseCode): Record<string, unknown> | null {
  const schemaPath = path.join(COLLECTION_ROOT, code, 'nexus-campus-schema.json');
  if (!fs.existsSync(schemaPath)) return null;
  const raw = fs.readFileSync(schemaPath, 'utf8');
  return JSON.parse(raw) as Record<string, unknown>;
}

export function registerCollectionRoutes(app: Express): void {
  // Public read-only index of the First Academic Collection (5 complete courses)
  app.get('/api/collection', (_req, res) => {
    try {
      const courses = ORDERED_COURSE_CODES.map((code) => {
        const schema = readCourseSchema(code);
        if (!schema) return null;

        const modulesRaw = Array.isArray(schema.modules)
          ? (schema.modules as Array<Record<string, unknown>>)
          : [];
        const lessonsRaw = Array.isArray(schema.lessons)
          ? (schema.lessons as Array<Record<string, unknown>>)
          : [];
        const activitiesRaw = Array.isArray(schema.activities)
          ? (schema.activities as Array<Record<string, unknown>>)
          : [];
        const glossaryRaw = Array.isArray(schema.glossary)
          ? (schema.glossary as Array<Record<string, unknown>>)
          : [];
        const referencesRaw = Array.isArray(schema.references)
          ? (schema.references as Array<Record<string, unknown>>)
          : [];
        const finalProject = (schema.final_project || {}) as Record<string, unknown>;
        const objectives = schema.objectives;
        let outcomesCount = 0;
        if (Array.isArray(objectives)) {
          outcomesCount = objectives.length;
        } else if (objectives && typeof objectives === 'object') {
          const objRec = objectives as Record<string, unknown>;
          const firstArr = Object.values(objRec).find((v) => Array.isArray(v));
          outcomesCount = Array.isArray(firstArr) ? firstArr.length : 0;
        }

        const docs = ALLOWED_DOC_KEYS.map((docKey) => {
          const modMatch = docKey.match(/^0([1-6])_MODULO_\d$/);
          let label = DOC_LABELS[docKey];
          if (modMatch) {
            const modIdx = Number(modMatch[1]) - 1;
            const modTitle = modulesRaw[modIdx]?.title;
            if (typeof modTitle === 'string' && modTitle.trim()) {
              label = modTitle.trim();
            }
          }
          return {
            key: docKey,
            label,
            filename: `${docKey}.md`,
          };
        });

        const meta = SCHOOL_ACCENTS[code];

        return {
          code,
          courseId: String(schema.course_id || code.toLowerCase()),
          title: String(schema.title || code),
          school: String(schema.school || ''),
          schoolId: meta.schoolId,
          accentHex: meta.accentHex,
          level: String(schema.level || 'NEXUS 01 STARTER'),
          modality: String(schema.modality || 'Autogestiva y en línea'),
          durationHours: Number(schema.duration_hours || 12),
          description: String(schema.description || ''),
          outcomesCount,
          modulesCount: modulesRaw.length,
          lessonsCount: lessonsRaw.length,
          activitiesCount: activitiesRaw.length,
          assessmentsCount: 8,
          questionsCount: 60,
          glossaryCount: glossaryRaw.length,
          referencesCount: referencesRaw.length,
          finalProjectName: String(finalProject.name || finalProject.title || ''),
          editorialStatus: String(
            schema.editorial_status ||
              'BORRADOR ACADÉMICO — PENDIENTE DE REVISIÓN Y APROBACIÓN INSTITUCIONAL'
          ),
          modules: modulesRaw.map((m, idx) => ({
            moduleId: String(m.module_id || `${code.toLowerCase()}-m${idx + 1}`),
            number: idx + 1,
            title: String(m.title || `Módulo ${idx + 1}`),
            description: String(m.description || ''),
            duration: String(m.duration || '2 horas'),
            docKey: `0${idx + 1}_MODULO_${idx + 1}`,
          })),
          docs,
        };
      }).filter((item): item is NonNullable<typeof item> => Boolean(item));

      res.json({
        collectionTitle: 'NEXUS ACADEMY — PRIMERA COLECCIÓN ACADÉMICA',
        editorialStatus:
          'BORRADOR ACADÉMICO — PENDIENTE DE REVISIÓN Y APROBACIÓN INSTITUCIONAL.',
        transparencyNotice:
          'Propuesta formativa interna de NEXUS ACADEMY (evaluación sugerida: 30 % actividades, 30 % evaluaciones de módulo, 40 % proyecto integrador; mínima propuesta 70/100). No cuenta con RVOE, acreditación oficial, certificación gubernamental ni reconocimiento externo.',
        verificationDate: '2026-12-26',
        totals: {
          courses: courses.length,
          hours: courses.reduce((sum, c) => sum + c.durationHours, 0),
          modules: courses.reduce((sum, c) => sum + c.modulesCount, 0),
          lessons: courses.reduce((sum, c) => sum + c.lessonsCount, 0),
          activities: courses.reduce((sum, c) => sum + c.activitiesCount, 0),
          questions: courses.reduce((sum, c) => sum + c.questionsCount, 0),
          glossaryTerms: courses.reduce((sum, c) => sum + c.glossaryCount, 0),
          references: courses.reduce((sum, c) => sum + c.referencesCount, 0),
        },
        courses,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error leyendo la Primera Colección.';
      res.status(500).json({ error: message });
    }
  });

  // Public read-only comparative matrix markdown
  app.get('/api/collection/matrix', (_req, res) => {
    try {
      const matrixPath = path.join(COLLECTION_ROOT, '00_INDICE_Y_MATRIZ_COMPARATIVA.md');
      if (!fs.existsSync(matrixPath)) {
        res.status(404).json({ error: 'Matriz comparativa no encontrada.' });
        return;
      }
      const markdown = fs.readFileSync(matrixPath, 'utf8');
      res.json({
        filename: '00_INDICE_Y_MATRIZ_COMPARATIVA.md',
        markdown,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error leyendo la matriz comparativa.';
      res.status(500).json({ error: message });
    }
  });

  // Public read-only course document markdown (strict allowlist)
  app.get('/api/collection/:code/doc/:docKey', (req, res) => {
    try {
      const code = String(req.params.code || '').trim().toUpperCase();
      const docKey = String(req.params.docKey || '').trim().toUpperCase();

      if (!isAllowedCourseCode(code)) {
        res.status(404).json({ error: 'Curso no encontrado en la Primera Colección.' });
        return;
      }
      if (!isAllowedDocKey(docKey)) {
        res.status(404).json({ error: 'Documento no válido para este curso.' });
        return;
      }

      const filePath = path.join(COLLECTION_ROOT, code, `${docKey}.md`);
      if (!fs.existsSync(filePath)) {
        res.status(404).json({ error: 'Archivo de contenido no encontrado.' });
        return;
      }

      const markdown = fs.readFileSync(filePath, 'utf8');
      res.json({
        code,
        docKey,
        filename: `${docKey}.md`,
        markdown,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error cargando documento del curso.';
      res.status(500).json({ error: message });
    }
  });

  // Public read-only NEXUS CAMPUS conceptual JSON schema
  app.get('/api/collection/:code/schema', (req, res) => {
    try {
      const code = String(req.params.code || '').trim().toUpperCase();
      if (!isAllowedCourseCode(code)) {
        res.status(404).json({ error: 'Curso no encontrado en la Primera Colección.' });
        return;
      }
      const schema = readCourseSchema(code);
      if (!schema) {
        res.status(404).json({ error: 'Esquema JSON no encontrado.' });
        return;
      }
      res.json({
        code,
        filename: 'nexus-campus-schema.json',
        schema,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error cargando esquema JSON.';
      res.status(500).json({ error: message });
    }
  });
}
