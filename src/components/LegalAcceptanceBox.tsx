import { ShieldCheck } from 'lucide-react';
import type { AgeDeclaration, LegalDocSlug } from '../types/academy';

export interface LegalAcceptanceState {
  ageDeclaration: AgeDeclaration;
  guardianName: string;
  guardianEmail: string;
  guardianAuthorized: boolean;
  privacyNoticeAcknowledged: boolean;
  termsAccepted: boolean;
  educationContractAccepted: boolean;
  marketingOptIn: boolean;
}

export const INITIAL_LEGAL_ACCEPTANCE: LegalAcceptanceState = {
  ageDeclaration: 'adult_18_plus',
  guardianName: '',
  guardianEmail: '',
  guardianAuthorized: false,
  privacyNoticeAcknowledged: false,
  termsAccepted: false,
  educationContractAccepted: false,
  marketingOptIn: false, // NEVER pre-checked
};

interface LegalAcceptanceBoxProps {
  mode: 'enrollment' | 'workshop' | 'contact';
  value: LegalAcceptanceState;
  onChange: (next: LegalAcceptanceState) => void;
  onOpenLegalDoc: (slug: LegalDocSlug) => void;
  termsVersion?: string;
  privacyVersion?: string;
  contractVersion?: string;
}

export function validateLegalAcceptance(
  mode: 'enrollment' | 'workshop' | 'contact',
  state: LegalAcceptanceState
): string | null {
  if (mode === 'enrollment' && state.ageDeclaration === 'minor_with_guardian') {
    if (state.guardianName.trim().length < 2) {
      return 'Para menores de 18 años es obligatorio indicar el nombre completo de madre, padre o tutor legal.';
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.guardianEmail.trim())) {
      return 'Ingresa un correo electrónico válido de madre, padre o tutor legal.';
    }
    if (!state.guardianAuthorized) {
      return 'Los menores de edad no pueden aceptar contratos por sí solos. Se requiere confirmar la autorización de madre, padre o tutor.';
    }
  }

  if (!state.privacyNoticeAcknowledged) {
    return 'Confirma que el Aviso de Privacidad fue puesto a tu disposición para continuar.';
  }

  if ((mode === 'enrollment' || mode === 'workshop') && !state.termsAccepted) {
    return 'Debes aceptar los Términos y Condiciones de Uso para enviar tu solicitud.';
  }

  if (mode === 'enrollment' && !state.educationContractAccepted) {
    return 'Debes aceptar las Condiciones de Contratación Educativa para enviar tu inscripción.';
  }

  return null;
}

export function LegalAcceptanceBox({
  mode,
  value,
  onChange,
  onOpenLegalDoc,
  termsVersion = '0.1-draft',
  privacyVersion = '0.1-draft',
  contractVersion = '0.1-draft',
}: LegalAcceptanceBoxProps) {
  const update = (patch: Partial<LegalAcceptanceState>) => {
    onChange({ ...value, ...patch });
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#090B14] hairline-border space-y-4">
      <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#00E5FF]">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
        <span>Privacidad, aceptación legal y consentimientos separados</span>
      </div>

      {/* Age & Minor Guardian Protection (Enrollment / Contracting) */}
      {mode === 'enrollment' && (
        <div className="space-y-3 pb-3 border-b border-[rgba(244,245,250,0.08)]">
          <p className="text-xs font-medium text-[#F4F5FA]">
            Declaración de mayoría de edad (protección a menores) *
          </p>
          <div className="flex flex-wrap gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-[#D8DDF0] cursor-pointer">
              <input
                type="radio"
                name="nexus-age-declaration"
                checked={value.ageDeclaration === 'adult_18_plus'}
                onChange={() =>
                  update({
                    ageDeclaration: 'adult_18_plus',
                    guardianAuthorized: false,
                  })
                }
                className="accent-[#7653D6]"
              />
              Soy mayor de 18 años
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[#D8DDF0] cursor-pointer">
              <input
                type="radio"
                name="nexus-age-declaration"
                checked={value.ageDeclaration === 'minor_with_guardian'}
                onChange={() => update({ ageDeclaration: 'minor_with_guardian' })}
                className="accent-[#7653D6]"
              />
              Soy menor de 18 años (requiere madre, padre o tutor)
            </label>
          </div>

          {value.ageDeclaration === 'minor_with_guardian' && (
            <div className="p-3.5 rounded-lg bg-[#101426] hairline-border space-y-3">
              <p className="text-xs text-[#C83DFF] leading-relaxed">
                Conforme a las políticas de AULEVORA — Academia Digital, las personas menores de 18 años no pueden aceptar contratos ni realizar compras por sí mismas. Registra los datos y autorización de madre, padre o tutor legal:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  maxLength={120}
                  value={value.guardianName}
                  onChange={(e) => update({ guardianName: e.target.value })}
                  placeholder="Nombre completo de madre, padre o tutor *"
                  className="px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
                <input
                  type="email"
                  maxLength={160}
                  value={value.guardianEmail}
                  onChange={(e) => update({ guardianEmail: e.target.value })}
                  placeholder="Correo del padre, madre o tutor *"
                  className="px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[#D8DDF0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={value.guardianAuthorized}
                  onChange={(e) => update({ guardianAuthorized: e.target.checked })}
                  className="mt-0.5 accent-[#7653D6]"
                />
                <span>
                  Declaro que soy madre, padre o tutor legal del menor y autorizo expresamente esta solicitud y el tratamiento de datos conforme al Aviso de Privacidad. *
                </span>
              </label>
            </div>
          )}
        </div>
      )}

      {/* 1. Privacy Notice Availability (Strictly separated from Terms & Marketing) */}
      <label className="flex items-start gap-2.5 text-xs text-[#D8DDF0] leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={value.privacyNoticeAcknowledged}
          onChange={(e) => update({ privacyNoticeAcknowledged: e.target.checked })}
          className="mt-0.5 accent-[#00E5FF]"
        />
        <span>
          Confirmo que se puso a mi disposición el{' '}
          <button
            type="button"
            onClick={() => onOpenLegalDoc('aviso-privacidad-simplificado')}
            className="text-[#00E5FF] hover:underline cursor-pointer"
          >
            Aviso de Privacidad Simplificado
          </button>{' '}
          y el{' '}
          <button
            type="button"
            onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
            className="text-[#00E5FF] hover:underline cursor-pointer"
          >
            Aviso de Privacidad Integral
          </button>{' '}
          (v{privacyVersion}) para finalidades primarias necesarias del servicio. *
        </span>
      </label>

      {/* 2. Terms & Conditions Acceptance (Separated) */}
      {(mode === 'enrollment' || mode === 'workshop') && (
        <label className="flex items-start gap-2.5 text-xs text-[#D8DDF0] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={value.termsAccepted}
            onChange={(e) => update({ termsAccepted: e.target.checked })}
            className="mt-0.5 accent-[#7653D6]"
          />
          <span>
            He leído y acepto los{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terminos-condiciones')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Términos y Condiciones de Uso
            </button>{' '}
            (v{termsVersion}) y la{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc('uso-aceptable')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Política de Uso Aceptable
            </button>
            . *
          </span>
        </label>
      )}

      {/* 3. Education Contracting Conditions (Enrollment) */}
      {mode === 'enrollment' && (
        <label className="flex items-start gap-2.5 text-xs text-[#D8DDF0] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={value.educationContractAccepted}
            onChange={(e) => update({ educationContractAccepted: e.target.checked })}
            className="mt-0.5 accent-[#7653D6]"
          />
          <span>
            Acepto las{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc('contratacion-educativa')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Condiciones de Contratación Educativa
            </button>{' '}
            (v{contractVersion}), la{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc('pagos-cancelaciones-reembolsos')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Política de Pagos y Reembolsos
            </button>{' '}
            y comprendo la{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc('certificados-constancias')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Política de Certificados y Constancias
            </button>{' '}
            (programas privados sin RVOE). *
          </span>
        </label>
      )}

      {/* 4. Optional Marketing Consent (NEVER pre-checked, strictly separate) */}
      <div className="pt-2 border-t border-[rgba(244,245,250,0.08)]">
        <label className="flex items-start gap-2.5 text-xs text-[#9BA3BE] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={value.marketingOptIn}
            onChange={(e) => update({ marketingOptIn: e.target.checked })}
            className="mt-0.5 accent-[#C83DFF]"
          />
          <span>
            <strong className="text-[#F4F5FA] font-medium">(Opcional)</strong> Autorizo recibir comunicaciones informativas sobre nuevos cursos, talleres y eventos de AULEVORA — Academia Digital (finalidades secundarias). Si no marcas esta casilla, no se registrará consentimiento promocional y podrás continuar normalmente.
          </span>
        </label>
      </div>
    </div>
  );
}
