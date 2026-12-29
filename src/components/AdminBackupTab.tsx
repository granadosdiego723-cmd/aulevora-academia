import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  FileCheck2,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import {
  getLegalEntityConfig,
  listAllLegalConsents,
  listAllPrivacyRequests,
  listMergedLegalDocuments,
} from '../services/legalService';
import type {
  CertificateRecord,
  ContactInquiryRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  EnrollmentRecord,
  FacultyResourceRecord,
  InstructorAssignmentRecord,
  LegalConsentRecord,
  LegalDocumentRecord,
  LegalEntityConfigRecord,
  ManagedCourseRecord,
  ManagedWorkshopRecord,
  MembershipRecord,
  PaymentLinkRecord,
  PaymentRecord,
  PrivacyRequestRecord,
  SalesRequestRecord,
  TransferInstructionsRecord,
  UserProfileRecord,
  WorkshopRegistrationRecord,
} from '../types/academy';

interface AdminBackupTabProps {
  users: UserProfileRecord[];
  salesRequests: SalesRequestRecord[];
  paymentLinks: PaymentLinkRecord[];
  transferInstructions: TransferInstructionsRecord | null;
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
  schemaVersion: 'aulevora-backup-v2' | 'nexus-backup-v1';
  exportedAt: string;
  platform: 'AULEVORA — Academia Digital';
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
  const [legalDocuments, setLegalDocuments] = useState<LegalDocumentRecord[]>([]);
  const [legalConsents, setLegalConsents] = useState<LegalConsentRecord[]>([]);
  const [privacyRequests, setPrivacyRequests] = useState<PrivacyRequestRecord[]>([]);
  const [legalEntityConfig, setLegalEntityConfig] = useState<LegalEntityConfigRecord | null>(null);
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

  useEffect(() => {
    void Promise.all([
      listMergedLegalDocuments(true).catch(() => []),
      listAllLegalConsents().catch(() => []),
      listAllPrivacyRequests().catch(() => []),
      getLegalEntityConfig().catch(() => null),
    ]).then(([docs, consents, privReqs, entityCfg]) => {
      setLegalDocuments(docs);
      setLegalConsents(consents);
      setPrivacyRequests(privReqs);
      setLegalEntityConfig(entityCfg);
    });
  }, []);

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
    salesRequests: serializeDates(props.salesRequests),
    paymentLinks: serializeDates(props.paymentLinks),
    paymentSettings: serializeDates(
      props.transferInstructions ? [props.transferInstructions] : []
    ),
    courseAuthorizations: serializeDates(props.allAuthorizations),
    enrollments: serializeDates(props.enrollments),
    instructorAssignments: serializeDates(props.assignments),
    workshopRegistrations: serializeDates(props.workshopRegs),
    contactInquiries: serializeDates(props.inquiries),
    managedCourses: serializeDates(props.managedCourses),
    managedWorkshops: serializeDates(props.managedWorkshops),
    assessments: serializeDates(props.allAssessments),
    resources: serializeDates(props.allResources),
    memberships: serializeDates(props.memberships),
    payments: serializeDates(props.payments),
    certificates: serializeDates(props.certificates),
    legalDocuments: serializeDates(legalDocuments),
    legalSettings: serializeDates(legalEntityConfig ? [legalEntityConfig] : []),
    legalConsents: serializeDates(legalConsents),
    privacyRequests: serializeDates(privacyRequests),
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
        schemaVersion: 'aulevora-backup-v2',
        exportedAt,
        platform: 'AULEVORA — Academia Digital',
        tierNotice:
          'Respaldo manual completo exportado desde AULEVORA ADMIN (incluye ventas MXN, enlaces de pago, autorizaciones y registros legales). No incluye contraseñas, tokens ni secretos.',
        counts,
        collections: datasetMap,
      };
      const canonical = JSON.stringify(payload);
      const sha256Checksum = await computeSha256Hex(canonical);
      const envelope: SignedBackupEnvelope = { ...payload, sha256Checksum };

      const filename = `aulevora-backup-${exportedAt.slice(0, 10)}.json`;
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
        (parsed.schemaVersion !== 'aulevora-backup-v2' &&
          parsed.schemaVersion !== 'nexus-backup-v1') ||
        !parsed.collections ||
        typeof parsed.collections !== 'object' ||
        typeof parsed.sha256Checksum !== 'string'
      ) {
        setVerifyStatus({
          valid: false,
          message:
            'El archivo JSON no coincide con el esquema oficial de respaldo AULEVORA o le falta la suma de verificación SHA-256.',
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
        message: `Respaldo íntegro y legible (${parsed.schemaVersion} · SHA-256 verificado: ${sha256Checksum.slice(0, 16)}…).`,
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
            <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#60A5FA]">
              <Database className="w-4 h-4" />
              RESPALDO MANUAL Y VERIFICACIÓN DE DATOS (AULEVORA-BACKUP-V2)
            </div>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              Exportación completa de colecciones operativas (JSON + SHA-256)
            </h3>
            <p className="text-xs text-[#C4CAD4] leading-relaxed max-w-2xl">
              Descarga una instantánea legible de todas las colecciones administrativas (incluyendo enlaces de pago, solicitudes de venta MXN, autorizaciones, documentos legales y consentimientos) sin contraseñas, tokens ni secretos.
            </p>
          </div>
          <button
            type="button"
            disabled={exporting}
            onClick={() => void handleDownloadSnapshot()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-xs font-semibold shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Generando JSON...' : `Exportar respaldo (${totalRecords} registros)`}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
          {Object.entries(counts).map(([name, count]) => (
            <div key={name} className="rounded-xl bg-[#090B14] hairline-border p-3">
              <span className="font-mono-tabular text-[10px] text-[#AEB8C6] block truncate">
                {name}
              </span>
              <span className="font-mono-tabular text-base font-semibold text-[#FFFFFF]">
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
          <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#F87171]">
            <FileCheck2 className="w-4 h-4" />
            VERIFICADOR DE INTEGRIDAD (SOLO LECTURA)
          </div>
          <h3 className="font-display text-base font-bold text-[#FFFFFF]">
            Comprobar un archivo de respaldo previamente exportado
          </h3>
          <p className="text-xs text-[#C4CAD4]">
            Valida localmente que el JSON sea legible y que su suma SHA-256 coincida sin modificar ningún dato en Firestore.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer">
          <Upload className="w-4 h-4 text-[#60A5FA]" />
          Seleccionar archivo aulevora-backup-*.json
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
