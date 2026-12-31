import { jsPDF } from 'jspdf';

export const CERTIFICATE_INSTITUTIONAL_DISCLAIMER =
  'Documento de carácter institucional y no oficial. Acredita la finalización del programa dentro de AULEVORA Academia Digital. No equivale a un título académico, grado, certificación oficial ni documento con RVOE.';

export const CERTIFICATE_DEFAULT_MODALITY = 'Aprendizaje autogestivo en línea';

export interface CertificatePdfInput {
  folio: string;
  studentName: string;
  courseTitle: string;
  courseCode: string;
  modality?: string;
  issuedAt: string | Date;
  quizCorrectCount?: number;
  quizTotalQuestions?: number;
  quizScorePercent?: number;
  verificationBaseUrl?: string;
}

export interface CertificateLogoAsset {
  dataUrl: string;
  format: 'JPEG' | 'PNG';
  naturalWidth: number;
  naturalHeight: number;
}

function formatSpanishLongDate(raw: string | Date): string {
  const date = raw instanceof Date ? raw : new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function buildCertificatePdfFilename(studentName: string, courseCode: string): string {
  const cleanName = (studentName || 'Participante')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48) || 'Participante';
  const cleanCode = (courseCode || 'AULEVORA')
    .replace(/[^a-zA-Z0-9-]+/g, '')
    .toUpperCase();
  return `Constancia_AULEVORA_${cleanName}_${cleanCode}.pdf`;
}

async function loadOfficialLogoAsset(): Promise<CertificateLogoAsset | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }
  try {
    const res = await fetch('/aulevora-logo.jpg');
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('No se pudo leer el logotipo oficial.'));
      reader.readAsDataURL(blob);
    });
    if (!dataUrl.startsWith('data:image/')) return null;

    const dims = await new Promise<{ w: number; h: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth || 1, h: img.naturalHeight || 1 });
      img.onerror = () => resolve({ w: 1, h: 1 });
      img.src = dataUrl;
    });

    return {
      dataUrl,
      format: dataUrl.includes('image/png') ? 'PNG' : 'JPEG',
      naturalWidth: dims.w,
      naturalHeight: dims.h,
    };
  } catch {
    return null;
  }
}

/**
 * Construye el PDF horizontal profesional (A4 landscape, 297 × 210 mm)
 * de la Constancia Institucional de Finalización de AULEVORA Academia Digital.
 */
export function buildCertificatePdfDocument(
  input: CertificatePdfInput,
  logoAsset: CertificateLogoAsset | null = null
): jsPDF {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: false,
  });

  const pageW = doc.internal.pageSize.getWidth(); // 297mm
  const pageH = doc.internal.pageSize.getHeight(); // 210mm
  const centerX = pageW / 2;

  const studentName = (input.studentName || '').trim();
  const courseTitle = (input.courseTitle || 'Programa AULEVORA').trim();
  const courseCode = (input.courseCode || '').trim().toUpperCase();
  const folio = (input.folio || '').trim().toUpperCase();
  const modality = (input.modality || CERTIFICATE_DEFAULT_MODALITY).trim();
  const issuedDateLabel = formatSpanishLongDate(input.issuedAt);
  const scoreSummary =
    typeof input.quizScorePercent === 'number'
      ? `${input.quizCorrectCount ?? Math.round((input.quizScorePercent / 100) * 10)}/${
          input.quizTotalQuestions ?? 10
        } (${input.quizScorePercent} %)`
      : 'Aprobada (>= 70 %)';

  // 1. Warm ivory diploma background (#FAF8F3)
  doc.setFillColor(250, 248, 243);
  doc.rect(0, 0, pageW, pageH, 'F');

  // 2. Deep Navy institutional header band + Blue/Red precision accent rule
  doc.setFillColor(12, 20, 38);
  doc.rect(0, 0, pageW, 29, 'F');
  doc.setFillColor(30, 64, 175); // Deep blue
  doc.rect(0, 29, pageW * 0.72, 2.2, 'F');
  doc.setFillColor(185, 28, 28); // Deep crimson red
  doc.rect(pageW * 0.72, 29, pageW * 0.28, 2.2, 'F');

  // 3. Refined double diploma border frame
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.75);
  doc.rect(9, 35, pageW - 18, pageH - 44);
  doc.setDrawColor(191, 203, 219);
  doc.setLineWidth(0.35);
  doc.rect(12, 38, pageW - 24, pageH - 50);

  // Subtle blue & red corner ornaments
  doc.setFillColor(30, 64, 175);
  doc.rect(9, 35, 16, 1.4, 'F');
  doc.rect(pageW - 25, 35, 16, 1.4, 'F');
  doc.setFillColor(185, 28, 28);
  doc.rect(9, pageH - 10.4, 16, 1.4, 'F');
  doc.rect(pageW - 25, pageH - 10.4, 16, 1.4, 'F');

  // 4. Official AULEVORA Logo (exact aspect ratio) + Brand Header
  let headerTextStartX = 16;
  if (logoAsset) {
    const targetH = 19;
    const aspect = logoAsset.naturalWidth / Math.max(1, logoAsset.naturalHeight);
    const targetW = Math.min(48, targetH * aspect);
    doc.addImage(logoAsset.dataUrl, logoAsset.format, 14, 5, targetW, targetH);
    headerTextStartX = 14 + targetW + 5;
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('AULEVORA', headerTextStartX, 13.5);

  doc.setTextColor(147, 197, 253);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Academia Digital  ·  Aprende. Crea. Transforma.', headerTextStartX, 20.5);

  doc.setTextColor(147, 197, 253);
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.2);
  doc.text('FOLIO ÚNICO', pageW - 14, 12, { align: 'right' });
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10.5);
  doc.text(folio, pageW - 14, 19, { align: 'right' });

  // 5. Diploma Title
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('ACADEMIA DIGITAL AULEVORA', centerX, 47.5, { align: 'center' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('CONSTANCIA INSTITUCIONAL DE FINALIZACIÓN', centerX, 57, { align: 'center' });

  doc.setDrawColor(185, 28, 28);
  doc.setLineWidth(0.65);
  doc.line(centerX - 38, 61.5, centerX + 38, 61.5);

  // 6. Recipient Protagonist Name
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text('Se otorga la presente constancia a', centerX, 71.5, { align: 'center' });

  doc.setTextColor(12, 20, 38);
  doc.setFont('times', 'bold');
  const maxNameWidth = pageW - 44;
  let nameSize = 26;
  doc.setFontSize(nameSize);
  while (doc.getTextWidth(studentName) > maxNameWidth && nameSize > 11) {
    nameSize -= 0.5;
    doc.setFontSize(nameSize);
  }
  // Keep the full student name on one line so it cannot collide with the underline below.
  doc.text(studentName, centerX, 85, { align: 'center' });

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.4);
  doc.line(centerX - 76, 89.5, centerX + 76, 89.5);

  // 7. Program Completion Copy & Panel
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Por haber completado satisfactoriamente el programa de formación:', centerX, 98.5, {
    align: 'center',
    maxWidth: pageW - 48,
  });

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.45);
  doc.roundedRect(30, 103.5, pageW - 60, 23, 2.5, 2.5, 'FD');

  doc.setTextColor(30, 64, 175);
  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.text(`CÓDIGO: ${courseCode}`, centerX, 111, { align: 'center' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  const maxCourseTitleWidth = pageW - 72;
  let titleFontSize = 15.5;
  doc.setFontSize(titleFontSize);
  while (doc.getTextWidth(courseTitle) > maxCourseTitleWidth && titleFontSize > 9.5) {
    titleFontSize -= 0.5;
    doc.setFontSize(titleFontSize);
  }
  // Fit the full course title on one line within its bordered area.
  doc.text(courseTitle, centerX, 120.5, { align: 'center' });

  // 8. Metadata Grid + Institutional Seal & Signature
  const metaY = 139;
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.text('MODALIDAD', 24, metaY);
  doc.text('FECHA DE EMISIÓN', 24, metaY + 12.5);
  doc.text('EVALUACIÓN FINAL', 92, metaY);
  doc.text('FOLIO ÚNICO', 92, metaY + 12.5);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(modality, 24, metaY + 5);
  doc.text(issuedDateLabel, 24, metaY + 17.5);
  doc.text(scoreSummary, 92, metaY + 5);
  doc.setFont('courier', 'bold');
  doc.setTextColor(30, 64, 175);
  doc.text(folio, 92, metaY + 17.5);

  // Visual Institutional Seal
  const sealX = pageW - 102;
  const sealY = metaY + 9;
  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(0.65);
  doc.circle(sealX, sealY, 10.5, 'S');
  doc.setDrawColor(185, 28, 28);
  doc.setLineWidth(0.3);
  doc.circle(sealX, sealY, 8.6, 'S');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.text('AULEVORA', sealX, sealY - 1, { align: 'center' });
  doc.setTextColor(30, 64, 175);
  doc.setFont('courier', 'bold');
  doc.setFontSize(5.2);
  doc.text('DIGITAL', sealX, sealY + 3.2, { align: 'center' });

  // Institutional Signature Block (never invents a personal name)
  const sigCenterX = pageW - 50;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.line(sigCenterX - 30, metaY + 10, sigCenterX + 30, metaY + 10);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('AULEVORA Academia Digital', sigCenterX, metaY + 15.2, { align: 'center' });
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.text('Sello y Registro Institucional', sigCenterX, metaY + 19.8, { align: 'center' });

  // 9. Legible Mandatory Non-Official Legal Notice
  doc.setFillColor(241, 245, 249);
  doc.rect(14, pageH - 24.5, pageW - 28, 12.5, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  doc.rect(14, pageH - 24.5, pageW - 28, 12.5, 'S');

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.text(CERTIFICATE_INSTITUTIONAL_DISCLAIMER, centerX, pageH - 19.5, {
    align: 'center',
    maxWidth: pageW - 36,
    lineHeightFactor: 1.35,
  });

  return doc;
}

export function generateCertificatePdfBytes(
  input: CertificatePdfInput,
  logoAsset: CertificateLogoAsset | null = null
): Uint8Array {
  const doc = buildCertificatePdfDocument(input, logoAsset);
  const arrayBuffer = doc.output('arraybuffer');
  return new Uint8Array(arrayBuffer);
}

export async function downloadCertificatePdf(input: CertificatePdfInput): Promise<void> {
  const logoAsset = await loadOfficialLogoAsset();
  const doc = buildCertificatePdfDocument(input, logoAsset);
  doc.save(buildCertificatePdfFilename(input.studentName, input.courseCode));
}
