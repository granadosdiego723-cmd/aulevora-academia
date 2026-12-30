import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

function mxn(n: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(n);
}

export function BreakEvenLab({ accentHex = '#10B981' }: { accentHex?: string }) {
  const [fixedCosts, setFixedCosts] = useState(4500);
  const [variableCost, setVariableCost] = useState(90);
  const [price, setPrice] = useState(290);
  const [targetUnits, setTargetUnits] = useState(40);

  const handleReset = () => {
    setFixedCosts(4500);
    setVariableCost(90);
    setPrice(290);
    setTargetUnits(40);
  };

  const calc = useMemo(() => {
    const unitMargin = price - variableCost;
    const marginPct = price > 0 ? (unitMargin / price) * 100 : 0;
    const breakEvenUnits = unitMargin > 0 ? Math.ceil(fixedCosts / unitMargin) : Infinity;
    const breakEvenMoney = Number.isFinite(breakEvenUnits) ? breakEvenUnits * price : 0;
    const revenue = targetUnits * price;
    const totalCost = fixedCosts + targetUnits * variableCost;
    const profit = revenue - totalCost;

    let score = 0;
    const items: LabFeedbackItem[] = [];

    if (unitMargin <= 0) {
      items.push({
        tone: 'improve',
        title: 'Precio por debajo del costo variable',
        explanation: 'Cada venta genera pérdida. Sube el precio o reduce insumos/comisiones antes de escalar.',
      });
    } else if (marginPct >= 50) {
      score += 40;
      items.push({
        tone: 'optimal',
        title: `Margen saludable (${marginPct.toFixed(1)}%)`,
        explanation: `Cada unidad aporta ${mxn(unitMargin)} para cubrir costos fijos y financiar crecimiento.`,
      });
    } else {
      score += 22;
      items.push({
        tone: 'good',
        title: `Margen ajustado (${marginPct.toFixed(1)}%)`,
        explanation: `Necesitas ${breakEvenUnits} ventas al mes solo para empatar costos fijos.`,
      });
    }

    if (unitMargin > 0 && targetUnits >= breakEvenUnits) {
      score += 40;
      items.push({
        tone: 'optimal',
        title: 'Meta mensual viable',
        explanation: `Con ${targetUnits} unidades superas el punto de equilibrio (${breakEvenUnits} u.) con utilidad de ${mxn(profit)}.`,
      });
    } else if (unitMargin > 0) {
      score += 15;
      items.push({
        tone: 'improve',
        title: `Faltan ${breakEvenUnits - targetUnits} ventas para equilibrar`,
        explanation: 'O bien incrementas volumen, o reduces costos fijos, o mejoras el valor percibido para ajustar precio.',
      });
    }

    if (fixedCosts <= revenue * 0.5 && unitMargin > 0) {
      score += 20;
      items.push({
        tone: 'optimal',
        title: 'Estructura fija ligera',
        explanation: 'Tus costos fijos no comprometen toda la liquidez operativa del mes.',
      });
    } else {
      items.push({
        tone: 'good',
        title: 'Vigila tus costos fijos',
        explanation: 'En negocios digitales nuevos conviene mantener suscripciones fijas al mínimo hasta validar demanda.',
      });
    }

    // SVG chart dimensions
    const maxUnits = Math.max(targetUnits * 1.25, Number.isFinite(breakEvenUnits) ? breakEvenUnits * 1.5 : 40, 20);
    const maxVal = Math.max(maxUnits * price, fixedCosts + maxUnits * variableCost, 1000);
    const xOf = (u: number) => 40 + (u / maxUnits) * 280;
    const yOf = (v: number) => 140 - (v / maxVal) * 115;

    const summary = [
      `MODELO FINANCIERO BÁSICO — Punto de equilibrio`,
      `• Costos fijos mensuales: ${mxn(fixedCosts)}`,
      `• Costo variable unitario: ${mxn(variableCost)} | Precio venta: ${mxn(price)}`,
      `• Margen de contribución: ${mxn(unitMargin)} (${marginPct.toFixed(1)}%)`,
      `• Punto de equilibrio: ${Number.isFinite(breakEvenUnits) ? `${breakEvenUnits} unidades (${mxn(breakEvenMoney)})` : 'Inviable (margen <= 0)'}`,
      `• Escenario meta (${targetUnits} u.): Ingresos ${mxn(revenue)} − Costos ${mxn(totalCost)} = ${mxn(profit)}`,
    ].join('\n');

    return { unitMargin, marginPct, breakEvenUnits, breakEvenMoney, revenue, totalCost, profit, score, items, summary, xOf, yOf, maxUnits };
  }, [fixedCosts, variableCost, price, targetUnits]);

  return (
    <InteractiveLabShell
      courseCode="AU-BI-102"
      labTitle="Calculadora de Punto de Equilibrio y Margen"
      subtitle="Visualiza cuántas unidades necesitas vender al mes para cubrir costos fijos y cuánto ganas en distintos escenarios de precio."
      instructions="Ajusta costos fijos, costo variable, precio y meta de ventas; observa el cruce exacto entre ingresos y costos totales."
      pedagogicalPrinciple="Aprendizaje Activo y Retroalimentación Inmediata"
      skillTrained="Viabilidad financiera básica, fijación de precio y cálculo de margen de contribución."
      pedagogicalExplanation="Ver moverse la línea de equilibrio en tiempo real ayuda a comprender por qué vender más barato puede exigir el triple de esfuerzo."
      accentHex={accentHex}
      score={calc.score}
      outputTitle="Ficha financiera del escenario"
      outputText={calc.summary}
      feedbackItems={calc.items}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            { label: 'Costos fijos / mes (MXN)', val: fixedCosts, set: setFixedCosts, min: 0, max: 30000, step: 250 },
            { label: 'Costo variable / u. (MXN)', val: variableCost, set: setVariableCost, min: 0, max: 1500, step: 10 },
            { label: 'Precio de venta (MXN)', val: price, set: setPrice, min: 50, max: 3000, step: 10 },
            { label: 'Meta mensual (unidades)', val: targetUnits, set: setTargetUnits, min: 5, max: 200, step: 5 },
          ].map((f) => (
            <label key={f.label} className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3.5 space-y-1.5 block">
              <span className="text-[11px] text-[#CBD2E8] block">{f.label}</span>
              <input
                type="number"
                min={f.min}
                max={f.max}
                step={f.step}
                value={f.val}
                onChange={(e) => f.set(Math.max(f.min, Number(e.target.value) || 0))}
                className="w-full rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.14)] px-3 py-1.5 font-mono text-sm text-[#F4F5FA]"
              />
            </label>
          ))}
          <div className="sm:col-span-2 grid grid-cols-3 gap-2.5">
            <div className="rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.08)] p-2.5 text-center">
              <span className="text-[10px] font-mono uppercase text-[#9BA3BE] block">Equilibrio</span>
              <span className="text-sm font-bold text-[#F4F5FA]">
                {Number.isFinite(calc.breakEvenUnits) ? `${calc.breakEvenUnits} u.` : 'Inviable'}
              </span>
            </div>
            <div className="rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.08)] p-2.5 text-center">
              <span className="text-[10px] font-mono uppercase text-[#9BA3BE] block">Margen u.</span>
              <span className="text-sm font-bold text-emerald-300">{mxn(calc.unitMargin)}</span>
            </div>
            <div className="rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.08)] p-2.5 text-center">
              <span className="text-[10px] font-mono uppercase text-[#9BA3BE] block">Utilidad</span>
              <span className={`text-sm font-bold ${calc.profit >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                {mxn(calc.profit)}
              </span>
            </div>
          </div>
        </div>

        {/* Clean SVG Break-Even Graph */}
        <div className="lg:col-span-6 rounded-xl bg-[#070B17] border border-[rgba(244,245,250,0.1)] p-4">
          <svg viewBox="0 0 340 165" className="w-full h-auto" role="img" aria-label="Gráfica comparativa de ingresos y costos totales">
            <line x1="40" y1="25" x2="40" y2="140" stroke="rgba(244,245,250,0.2)" strokeWidth="1" />
            <line x1="40" y1="140" x2="320" y2="140" stroke="rgba(244,245,250,0.2)" strokeWidth="1" />
            {/* Cost line */}
            <line
              x1={calc.xOf(0)}
              y1={calc.yOf(fixedCosts)}
              x2={calc.xOf(calc.maxUnits)}
              y2={calc.yOf(fixedCosts + calc.maxUnits * variableCost)}
              stroke="#F87171"
              strokeWidth="2.5"
            />
            {/* Revenue line */}
            <line
              x1={calc.xOf(0)}
              y1={calc.yOf(0)}
              x2={calc.xOf(calc.maxUnits)}
              y2={calc.yOf(calc.maxUnits * price)}
              stroke="#34D399"
              strokeWidth="2.5"
            />
            {/* Break-even point */}
            {Number.isFinite(calc.breakEvenUnits) && calc.breakEvenUnits <= calc.maxUnits && (
              <circle
                cx={calc.xOf(calc.breakEvenUnits)}
                cy={calc.yOf(calc.breakEvenMoney)}
                r="5"
                fill="#00E5FF"
                stroke="#070B17"
                strokeWidth="2"
              />
            )}
            <text x="48" y="18" fill="#34D399" fontSize="10">Ingresos</text>
            <text x="115" y="18" fill="#F87171" fontSize="10">Costos totales</text>
            <text x="208" y="18" fill="#00E5FF" fontSize="10">Punto equilibrio</text>
            <text x="180" y="158" fill="#9BA3BE" fontSize="10" textAnchor="middle">Unidades vendidas al mes</text>
          </svg>
        </div>
      </div>
    </InteractiveLabShell>
  );
}
