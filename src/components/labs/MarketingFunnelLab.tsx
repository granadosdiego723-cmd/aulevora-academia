import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

function mxn(n: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(n);
}

export function MarketingFunnelLab({ accentHex = '#34D399' }: { accentHex?: string }) {
  const [budget, setBudget] = useState(3000);
  const [cpm, setCpm] = useState(60);
  const [ctr, setCtr] = useState(2.0);
  const [convRate, setConvRate] = useState(3.5);
  const [ticket, setTicket] = useState(450);
  const [marginPct, setMarginPct] = useState(65);

  const handleReset = () => {
    setBudget(3000);
    setCpm(60);
    setCtr(2.0);
    setConvRate(3.5);
    setTicket(450);
    setMarginPct(65);
  };

  const metrics = useMemo(() => {
    const impressions = cpm > 0 ? Math.round((budget / cpm) * 1000) : 0;
    const clicks = Math.round(impressions * (ctr / 100));
    const customers = Math.max(0, Math.floor(clicks * (convRate / 100)));
    const revenue = customers * ticket;
    const grossProfit = revenue * (marginPct / 100);
    const netProfit = grossProfit - budget;
    const roas = budget > 0 ? revenue / budget : 0;
    const cac = customers > 0 ? budget / customers : 0;
    const cpc = clicks > 0 ? budget / clicks : 0;

    let score = 0;
    const items: LabFeedbackItem[] = [];

    if (netProfit > 0) {
      score += 45;
      items.push({
        tone: 'optimal',
        title: `Campaña rentable (${mxn(netProfit)} netos)`,
        explanation: `Tu margen bruto (${mxn(grossProfit)}) cubre la pauta (${mxn(budget)}) con ganancia real.`,
      });
    } else {
      score += 12;
      items.push({
        tone: 'improve',
        title: `Pérdida operativa (${mxn(netProfit)})`,
        explanation: 'Ajusta CTR, conversión de landing o ticket promedio: el ROAS por sí solo engaña si el margen no alcanza.',
      });
    }

    if (ctr >= 1.5) {
      score += 25;
      items.push({
        tone: 'optimal',
        title: `CTR saludable (${ctr.toFixed(1)}%)`,
        explanation: 'Tu anuncio logra buena relevancia frente al público objetivo y mantiene CPC controlado.',
      });
    } else {
      score += 10;
      items.push({
        tone: 'improve',
        title: `CTR bajo (${ctr.toFixed(1)}%)`,
        explanation: 'Antes de subir presupuesto, mejora el gancho visual, la promesa o la segmentación.',
      });
    }

    if (convRate >= 2.5) {
      score += 30;
      items.push({
        tone: 'good',
        title: `Conversión sólida (${convRate.toFixed(1)}%)`,
        explanation: `Cada cliente te cuesta ${customers > 0 ? mxn(cac) : 'N/A'} de adquisición (CAC).`,
      });
    } else {
      score += 12;
      items.push({
        tone: 'improve',
        title: `Fricción en página de destino (${convRate.toFixed(1)}%)`,
        explanation: 'Revisa claridad de la oferta, velocidad móvil y fricción del pago antes de comprar más clics.',
      });
    }

    const summary = [
      `SIMULACIÓN DE EMBUDO — Presupuesto: ${mxn(budget)}`,
      `• Impresiones estimadas: ${impressions.toLocaleString('es-MX')} (CPM ${mxn(cpm)})`,
      `• Clics: ${clicks.toLocaleString('es-MX')} (CTR ${ctr.toFixed(1)}% · CPC ${mxn(cpc)})`,
      `• Clientes: ${customers} (Conv. ${convRate.toFixed(1)}% · CAC ${customers > 0 ? mxn(cac) : '—'})`,
      `• Ingresos brutos: ${mxn(revenue)} (ROAS ${roas.toFixed(2)}x)`,
      `• Margen bruto (${marginPct}%): ${mxn(grossProfit)} | Utilidad neta: ${mxn(netProfit)}`,
    ].join('\n');

    return { impressions, clicks, customers, revenue, grossProfit, netProfit, roas, cac, cpc, score, items, summary };
  }, [budget, cpm, ctr, convRate, ticket, marginPct]);

  return (
    <InteractiveLabShell
      courseCode="AU-BI-103"
      labTitle="Simulador de Embudo, ROAS y CAC Real"
      subtitle="Modela el impacto real de CTR, tasa de conversión, ticket promedio y margen en tus campañas antes de invertir presupuesto."
      instructions="Mueve los controles del embudo para comprobar cómo pequeños cambios en CTR o conversión transforman la utilidad neta."
      pedagogicalPrinciple="Aprendizaje Experiencial de Kolb y Práctica Deliberada de Ericsson"
      skillTrained="Lectura financiera de métricas digitales (CPC, CAC, ROAS y margen neto)."
      pedagogicalExplanation="Simular escenarios sin riesgo financiero entrena la intuición de dónde optimizar primero: creativo, landing o precio."
      accentHex={accentHex}
      score={metrics.score}
      outputTitle="Resumen ejecutivo del embudo"
      outputText={metrics.summary}
      feedbackItems={metrics.items}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Presupuesto pauta (MXN)', val: budget, set: setBudget, min: 500, max: 25000, step: 500, fmt: mxn(budget) },
          { label: 'CPM estimado (MXN)', val: cpm, set: setCpm, min: 20, max: 200, step: 5, fmt: mxn(cpm) },
          { label: 'CTR del anuncio (%)', val: ctr, set: setCtr, min: 0.3, max: 6, step: 0.1, fmt: `${ctr.toFixed(1)}%` },
          { label: 'Conversión destino (%)', val: convRate, set: setConvRate, min: 0.5, max: 12, step: 0.5, fmt: `${convRate.toFixed(1)}%` },
          { label: 'Ticket promedio (MXN)', val: ticket, set: setTicket, min: 100, max: 3000, step: 50, fmt: mxn(ticket) },
          { label: 'Margen bruto (%)', val: marginPct, set: setMarginPct, min: 15, max: 95, step: 5, fmt: `${marginPct}%` },
        ].map((ctrl) => (
          <label
            key={ctrl.label}
            className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3.5 space-y-2 block"
          >
            <div className="flex items-center justify-between text-xs gap-2">
              <span className="text-[#CBD2E8]">{ctrl.label}</span>
              <span className="font-mono font-semibold text-[#F4F5FA]">{ctrl.fmt}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="w-full accent-[#34D399]"
            />
          </label>
        ))}
      </div>

      {/* Funnel KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Impresiones', value: metrics.impressions.toLocaleString('es-MX'), tone: 'text-[#F4F5FA]' },
          { label: 'Clics (CPC)', value: `${metrics.clicks} (${mxn(metrics.cpc)})`, tone: 'text-[#38BDF8]' },
          { label: 'ROAS bruto', value: `${metrics.roas.toFixed(2)}x`, tone: metrics.roas >= 2 ? 'text-emerald-300' : 'text-amber-300' },
          { label: 'Utilidad neta', value: mxn(metrics.netProfit), tone: metrics.netProfit > 0 ? 'text-emerald-300' : 'text-rose-300' },
        ].map((k) => (
          <div key={k.label} className="rounded-xl bg-[#080D1C] border border-[rgba(244,245,250,0.1)] p-3.5 text-center">
            <p className="text-[11px] font-mono uppercase text-[#9BA3BE]">{k.label}</p>
            <p className={`text-base sm:text-lg font-display font-bold mt-1 ${k.tone}`}>{k.value}</p>
          </div>
        ))}
      </div>
    </InteractiveLabShell>
  );
}
