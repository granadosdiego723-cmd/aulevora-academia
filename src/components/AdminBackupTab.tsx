import { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  FileCheck2,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import type {
  CertificateRecord,
  ContactInquiryRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  EnrollmentRecord,
  FacultyResourceRecord,
  InstructorAssignmentRecord,
  ManagedCourseRecord,
  ManagedWorkshopRecord,
  MembershipRecord,
  PaymentRecord,
  UserProfileRecord,
  WorkshopRegistrationRecord,
} from '../types/academy';

interface AdminBackupTabProps {
  users: UserProfileRecord[];
  enrollments: EnrollmentRecord[];
  assignments: InstructorAssignmentRecord[];
  workshopRegs: WorkshopRegistrationRecord[];
  inquiries: ContactInquiryRecord[];
  managedCourses: ManagedCourseRecord[];
  managedWorkshops: ManagedWorkshopRecord[];
  allAuthorizations: CourseAuthorizationRecord[];
  allAssessments: CourseAssessmentRecord[];
  allResources: FacultyResourceRecord[];
  memberships: MembershipRecord[];
  payments: PaymentRecord[];
  certificates: CertificateRecord[];
}

interface BackupPayload {
  schemaVersion: 'nexus-backup-v1';
  exportedAt: string;
  platform: 'NEXUS ACADEMY';
  tierNotice: string;
  counts: Record<string, number>;
  collections: Record<string, unknown[]>;
}

interface SignedBackupEnvelope extends BackupPayload {
  sha256Checksum: string;
}

async function computeSha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function serializeDates<T>(items: T[]): unknown[] {
  return JSON.parse(
    JSON.stringify(items, (_key, value) => {
      if (value instanceof Date) return value.toISOString();
      return value;
    })
  ) as unknown[];
}

export function AdminBackupTab(props: AdminBackupTabProps) {
  const [exporting, setExporting] = useState(false);
  const [lastExportInfo, setLastExportInfo] = useState<{
    filename: string;
    checksum: string;
    totalRecords: number;
    exportedAt: string;
  } | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<{
    valid: boolean;
    message: string;
    counts?: Record<string, number>;
    exportedAt?: string;
  } | null>(null);

  const sanitizedUsers = props.users.map((u) => ({
    uid: u.uid,
    displayName: u.displayName,
    email: u.email,
    role: u.role,
    status: u.status,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  }));

  const datasetMap: Record<string, unknown[]> = {
    users: serializeDates(sanitizedUsers),
    enrollments: serializeDates(props.enrollments),
    instructorAssignments: serializeDates(props.assignments),
    workshopRegistrations: serializeDates(props.workshopRegs),
    contactInquiries: serializeDates(props.inquiries),
    managedCourses: serializeDates(props.managedCourses),
    managedWorkshops: serializeDates(props.managedWorkshops),
    courseAuthorizations: serializeDates(props.allAuthorizations),
    assessments: serializeDates(props.allAssessments),
    resources: serializeDates(props.allResources),
    memberships: serializeDates(props.memberships),
    payments: serializeDates(props.payments),
    certificates: serializeDates(props.certificates),
  };

  const counts: Record<string, number> = Object.fromEntries(
    Object.entries(datasetMap).map(([k, v]) => [k, v.length])
  );
  const totalRecords = Object.values(counts).reduce((a, b) => a + b, 0);

  const handleDownloadSnapshot = async () => {
    setExporting(true);
    try {
      const exportedAt = new Date().toISOString();
      const payload: BackupPayload = {
        schemaVersion: 'nexus-backup-v1',
        exportedAt,
        platform: 'NEXUS ACADEMY',
        tierNotice:
          'Respaldo manual exportado desde NEXUS ADMIN (Firebase Starter Tier). No incluye contraseñas, tokens ni secretos.',
        counts,
        collections: datasetMap,
      };
      const canonical = JSON.stringify(payload);
      const sha256Checksum = await computeSha256Hex(canonical);
      const envelope: SignedBackupEnvelope = { ...payload, sha256Checksum };

      const filename = `nexus-academy-backup-${exportedAt.slice(0, 10)}.json`;
      const blob = new Blob([JSON.stringify(envelope, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setLastExportInfo({ filename, checksum: sha256Checksum, totalRecords, exportedAt });
    } finally {
      setExporting(false);
    }
  };

  const handleVerifyBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<SignedBackupEnvelope>;
      if (
        parsed.schemaVersion !== 'nexus-backup-v1' ||
        !parsed.collections ||
        typeof parsed.collections !== 'object' ||
        typeof parsed.sha256Checksum !== 'string'
      ) {
        setVerifyStatus({
          valid: false,
          message:
            'El archivo JSON no coincide con el esquema oficial nexus-backup-v1 o le falta la suma de verificación SHA-256.',
        });
        return;
      }

      const { sha256Checksum, ...rest } = parsed;
      const expected = await computeSha256Hex(JSON.stringify(rest));
      if (expected !== sha256Checksum) {
        setVerifyStatus({
          valid: false,
          message:
            'Alerta de integridad: el archivo fue modificado o está corrupto (el checksum SHA-256 no coincide).',
        });
        return;
      }

      const verifiedCounts: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed.collections)) {
        verifiedCounts[k] = Array.isArray(v) ? v.length : 0;
      }
      setVerifyStatus({
        valid: true,
        message: `Respaldo íntegro y legible (SHA-256 verificado: ${sha256Checksum.slice(0, 16)}…).`,
        counts: verifiedCounts,
        exportedAt: parsed.exportedAt,
      });
    } catch {
      setVerifyStatus({
        valid: false,
        message: 'No se pudo leer el archivo. Asegúrate de seleccionar un JSON válido.',
      });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <section className="nexus-surface rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(244,245,250,0.09)]">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#00E5FF]">
              <Database className="w-4 h-4" />
              RESPALDO MANUAL Y VERIFICACIÓN DE DATOS (STARTER TIER)
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F5FA]">
              Exportación segura de colecciones operativas (JSON + SHA-256)
            </h3>
            <p className="text-xs text-[#9BA3BE] leading-relaxed max-w-2xl">
              Descarga una instantánea legible de las colecciones administrativas sin contraseñas, tokens ni secretos. En el plan gratuito de Firebase no existen respaldos automáticos programados; se recomienda exportar semanalmente antes de cualquier cambio mayor.
            </p>
          </div>
          <button
            type="button"
            disabled={exporting}
            onClick={() => void handleDownloadSnapshot()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-xs font-medium shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Generando JSON...' : `Exportar respaldo (${totalRecords} registros)`}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
          {Object.entries(counts).map(([name, count]) => (
            <div key={name} className="rounded-xl bg-[#090B14] hairline-border p-3">
              <span className="font-mono-tabular text-[10px] text-[#9BA3BE] block truncate">
                {name}
              </span>
              <span className="font-mono-tabular text-base font-semibold text-[#F4F5FA]">
                {count}
              </span>
            </div>
          ))}
        </div>

        {lastExportInfo && (
          <div
            role="status"
            className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 p-4 text-xs text-emerald-200 space-y-1"
          >
            <p className="font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Respaldo descargado: {lastExportInfo.filename} ({lastExportInfo.totalRecords}{' '}
              registros)
            </p>
            <p className="font-mono-tabular text-[11px] break-all opacity-90">
              SHA-256: {lastExportInfo.checksum}
            </p>
          </div>
        )}
      </section>

      <section className="nexus-surface rounded-2xl p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#C83DFF]">
            <FileCheck2 className="w-4 h-4" />
            VERIFICADOR DE INTEGRIDAD (SOLO LECTURA)
          </div>
          <h3 className="font-display text-base font-bold text-[#F4F5FA]">
            Comprobar un archivo de respaldo previamente exportado
          </h3>
          <p className="text-xs text-[#9BA3BE]">
            Valida localmente que el JSON sea legible y que su suma SHA-256 coincida sin modificar ningún dato en Firestore.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer">
          <Upload className="w-4 h-4 text-[#00E5FF]" />
          Seleccionar archivo nexus-academy-backup-*.json
          <input
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleVerifyBackupFile(e)}
            className="hidden"
          />
        </label>

        {verifyStatus && (
          <div
            role="status"
            className={`rounded-xl p-4 border text-xs space-y-2 ${
              verifyStatus.valid
                ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                : 'bg-rose-500/10 border-rose-400/35 text-rose-200'
            }`}
          >
            <p className="font-semibold flex items-center gap-1.5">
              {verifyStatus.valid ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <ShieldAlert className="w-4 h-4 shrink-0" />
              )}
              {verifyStatus.message}
            </p>
            {verifyStatus.valid && verifyStatus.exportedAt && (
              <p className="text-[11px] opacity-85">
                Fecha de exportación original: {verifyStatus.exportedAt}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
