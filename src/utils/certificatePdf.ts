import { jsPDF } from 'jspdf';

export const CERTIFICATE_INSTITUTIONAL_DISCLAIMER =
  'Documento de carácter institucional y no oficial. Acredita únicamente la finalización del programa dentro de AULEVORA Academia Digital. No equivale a un título académico, grado, certificación oficial, RVOE ni autorización para ejercer una profesión.';

export const CERTIFICATE_DEFAULT_MODALITY = 'Aprendizaje autogestivo en línea';

export interface CertificatePdfInput {
  folio: string;
  studentName: string;
  courseTitle: string;
  courseCode: string;
  modality?: string;
  issuedAt: string | Date;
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
 * Construye el documento PDF horizontal (A4 landscape, 297 × 210 mm)
 * de la Constancia Institucional de Finalización de AULEVORA Academia Digital.
 * Funciona tanto en navegador como en entorno Node.js (pruebas automatizadas).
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

  const studentName = (input.studentName || 'Estudiante AULEVORA').trim();
  const courseTitle = (input.courseTitle || 'Programa AULEVORA').trim();
  const courseCode = (input.courseCode || '').trim().toUpperCase();
  const folio = (input.folio || '').trim().toUpperCase();
  const modality = (input.modality || CERTIFICATE_DEFAULT_MODALITY).trim();
  const issuedDateLabel = formatSpanishLongDate(input.issuedAt);
  const baseUrl = (
    input.verificationBaseUrl ||
    (typeof window !== 'undefined' ? window.location.origin : '')
  ).replace(/\/+$/, '');
  const verifyPath = baseUrl ? `${baseUrl}/verificar/${folio}` : `/verificar/${folio}`;

  // 1. Clean printable crisp white canvas
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageW, pageH, 'F');

  // 2. Dark institutional header band (top edge) + precision brand accent bars
  doc.setFillColor(11, 14, 23); // #0B0E17 AULEVORA deep charcoal
  doc.rect(0, 0, pageW, 30, 'F');

  // Dual accent line (Royal Blue + Crimson Red)
  doc.setFillColor(37, 99, 235); // #2563EB
  doc.rect(0, 30, pageW * 0.68, 2.2, 'F');
  doc.setFillColor(220, 38, 38); // #DC2626
  doc.rect(pageW * 0.68, 30, pageW * 0.32, 2.2, 'F');

  // Subtle double institutional border frame
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.7);
  doc.rect(9, 36, pageW - 18, pageH - 45);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.rect(11.5, 38.5, pageW - 23, pageH - 50);

  // Corner geometric accents inside frame
  doc.setFillColor(37, 99, 235);
  doc.rect(9, 36, 12, 1.4, 'F');
  doc.rect(pageW - 21, 36, 12, 1.4, 'F');
  doc.setFillColor(220, 38, 38);
  doc.rect(9, pageH - 10.4, 12, 1.4, 'F');
  doc.rect(pageW - 21, pageH - 10.4, 12, 1.4, 'F');

  // 3. Official AULEVORA Logo (preserving exact aspect ratio) + Institution Name in Header
  let headerTextStartX = 16;
  if (logoAsset) {
    const targetH = 19;
    const aspect = logoAsset.naturalWidth / Math.max(1, logoAsset.naturalHeight);
    const targetW = Math.min(48, targetH * aspect);
    doc.addImage(logoAsset.dataUrl, logoAsset.format, 14, 5.5, targetW, targetH);
    headerTextStartX = 14 + targetW + 5;
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('AULEVORA Academia Digital', headerTextStartX, 14.5);

  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Aprende. Crea. Transforma.  |  Formación Digital Autogestiva', headerTextStartX, 21);

  // Right side of header: Folio block
  doc.setTextColor(147, 197, 253);
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.text('FOLIO INSTITUCIONAL', pageW - 14, 12.5, { align: 'right' });
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10.5);
  doc.text(folio, pageW - 14, 19.5, { align: 'right' });

  // 4. Main Certificate Title
  doc.setTextColor(37, 99, 235);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('DOCUMENTO INSTITUCIONAL DE ACREDITACIÓN INTERNA', centerX, 49, { align: 'center' });

  doc.setTextColor(11, 14, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('CONSTANCIA INSTITUCIONAL DE FINALIZACIÓN', centerX, 59, { align: 'center' });

  // Decorative divider under title
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.7);
  doc.line(centerX - 42, 63.5, centerX + 42, 63.5);

  // 5. Recipient statement
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text('AULEVORA Academia Digital otorga la presente constancia a', centerX, 74, {
    align: 'center',
  });

  // Student Full Name
  doc.setTextColor(11, 14, 23);
  doc.setFont('helvetica', 'bold');
  const nameSize = studentName.length > 36 ? 21 : 25;
  doc.setFontSize(nameSize);
  doc.text(studentName, centerX, 87, { align: 'center', maxWidth: pageW - 44 });

  // Subtle underline under student name
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(centerX - 68, 91.5, centerX + 68, 91.5);

  // Program completion copy
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(
    'por haber completado satisfactoriamente todos los módulos y aprobado la evaluación final del programa:',
    centerX,
    100.5,
    { align: 'center', maxWidth: pageW - 48 }
  );

  // Program highlight panel
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.roundedRect(32, 106, pageW - 64, 24, 2.5, 2.5, 'FD');

  doc.setTextColor(37, 99, 235);
  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.text(`CÓDIGO DEL PROGRAMA: ${courseCode}`, centerX, 113.5, { align: 'center' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  const titleFontSize = courseTitle.length > 48 ? 13.5 : 15.5;
  doc.setFontSize(titleFontSize);
  doc.text(courseTitle, centerX, 123, { align: 'center', maxWidth: pageW - 76 });

  // Modality line
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(`Modalidad: ${modality}`, centerX, 138.5, { align: 'center' });

  // 6. Metadata & Institutional Signature Row
  const metaY = 152;
  // Left column: Issue date & folio
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('FECHA DE EMISIÓN', 24, metaY);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(issuedDateLabel, 24, metaY + 5.5);

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('VERIFICACIÓN DE FOLIO', 24, metaY + 13.5);
  doc.setTextColor(37, 99, 235);
  doc.setFont('courier', 'normal');
  doc.setFontSize(7.8);
  doc.text(verifyPath, 24, metaY + 18.5, { maxWidth: 110 });

  // Center-right institutional seal & signature block
  const sigCenterX = pageW - 68;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.line(sigCenterX - 38, metaY + 11, sigCenterX + 38, metaY + 11);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('AULEVORA Academia Digital', sigCenterX, metaY + 16.5, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Dirección Académica y Registro de Constancias', sigCenterX, metaY + 21, {
    align: 'center',
  });

  // Subtle geometric institutional seal badge next to signature
  const sealX = centerX + 8;
  const sealY = metaY + 9;
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.6);
  doc.circle(sealX, sealY, 11, 'S');
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.25);
  doc.circle(sealX, sealY, 9.2, 'S');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.text('AULEVORA', sealX, sealY - 1.2, { align: 'center' });
  doc.setTextColor(37, 99, 235);
  doc.setFont('courier', 'bold');
  doc.setFontSize(5.5);
  doc.text('VERIFICADA', sealX, sealY + 3.2, { align: 'center' });

  // 7. Mandatory Institutional Legal Disclaimer (clear, legible, non-official notice)
  doc.setFillColor(248, 250, 252);
  doc.rect(14, pageH - 25.5, pageW - 28, 13.5, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.25);
  doc.rect(14, pageH - 25.5, pageW - 28, 13.5, 'S');

  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.text(CERTIFICATE_INSTITUTIONAL_DISCLAIMER, centerX, pageH - 20.5, {
    align: 'center',
    maxWidth: pageW - 36,
    lineHeightFactor: 1.35,
  });

  return doc;
}

/**
 * Genera el PDF como Uint8Array (ideal para pruebas y verificación de contenido).
 */
export function generateCertificatePdfBytes(
  input: CertificatePdfInput,
  logoAsset: CertificateLogoAsset | null = null
): Uint8Array {
  const doc = buildCertificatePdfDocument(input, logoAsset);
  const arrayBuffer = doc.output('arraybuffer');
  return new Uint8Array(arrayBuffer);
}

/**
 * Genera y descarga directamente el archivo PDF de la constancia en el navegador
 * incrustando el logotipo oficial de AULEVORA con su proporción original.
 */
export async function downloadCertificatePdf(input: CertificatePdfInput): Promise<void> {
  const logoAsset = await loadOfficialLogoAsset();
  const doc = buildCertificatePdfDocument(input, logoAsset);
  const safeFolio = (input.folio || 'CONSTANCIA').replace(/[^A-Z0-9-]/gi, '_');
  doc.save(`Constancia_AULEVORA_${safeFolio}.pdf`);
}
