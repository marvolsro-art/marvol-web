import React from 'react';
import { AnimatedCounter, ScrollReveal } from '@/components/ScrollReveal';
import { BatteryIcon, BoltIcon, ShieldIcon } from '@/components/icons';
import { calculateSolarEstimate } from '@/lib/calculator';

/**
 * Merged Model Savings + SIEA Subsidy section.
 * Modelová situácia = priemerná slovenská domácnosť (Eurostat 2024: 5 764 GWh / 1,73 mil. domácností ≈ 3,3 MWh/rok).
 * Model počítame so spotrebou 3,5 MWh/rok ako rezervou.
 * Čísla sa počítajú priamo cez lib/calculator.ts (3,3 kWp, výroba 3,53 MWh, 0,18 €/kWh, prebytky 0,08 €/kWh, dotácia 1 000 €):
 * - Ročný účet pred FVE: 630 €/rok
 * - Bez batérie: investícia po dotácii 2 465 €, úspora 475 €/rok (347 € vlastná spotreba + 128 € prebytky), účet s FVE 283 €/rok, návratnosť cca 5,2 roka
 * - S batériou: investícia po dotácii 5 765 €, úspora 562 €/rok (504 € vlastná spotreba + 58 € prebytky), účet s FVE 126 €/rok, návratnosť cca 10,3 roka
 */
const formatIntSk = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const MODEL_NO_BATTERY = calculateSolarEstimate({
  propertyType: 'home',
  annualMwh: 3.5,
  hasBattery: false,
  hasEV: false,
});

const MODEL_WITH_BATTERY = calculateSolarEstimate({
  propertyType: 'home',
  annualMwh: 3.5,
  hasBattery: true,
  hasEV: false,
});

const MAIN_MODEL = {
  investment: `${formatIntSk(MODEL_NO_BATTERY.netPrice)} €`,
  savings: MODEL_NO_BATTERY.estimatedSavings,
  billBefore: `${formatIntSk(MODEL_NO_BATTERY.annualBillBefore)} € / rok`,
  billAfter: `${formatIntSk(MODEL_NO_BATTERY.annualBillAfter)} € / rok`,
  surplusIncome: `${formatIntSk(MODEL_NO_BATTERY.surplusIncome)} € / rok`,
  payback: `cca ${MODEL_NO_BATTERY.paybackYears.replace('.', ',')} roka`,
};

const BILL_STRIP = (() => {
  const before = MODEL_NO_BATTERY.annualBillBefore;
  const after = MODEL_NO_BATTERY.annualBillAfter;
  const surplus = MODEL_NO_BATTERY.surplusIncome;
  const afterPct = before > 0 ? Math.max(Math.round((after / before) * 100), 6) : 12;
  const surplusPct = before > 0 && surplus > 0 ? Math.min(Math.max(Math.round((surplus / before) * 100), 3), 100 - afterPct) : 0;
  return { before: formatIntSk(before), after: formatIntSk(after), surplus: formatIntSk(surplus), afterPct, surplusPct };
})();

const BATTERY_MODEL = {
  investment: `${formatIntSk(MODEL_WITH_BATTERY.netPrice)} €`,
  savings: formatIntSk(MODEL_WITH_BATTERY.estimatedSavings),
  directSavings: formatIntSk(MODEL_WITH_BATTERY.directSavings),
  surplusIncome: formatIntSk(MODEL_WITH_BATTERY.surplusIncome),
  billAfter: `${formatIntSk(MODEL_WITH_BATTERY.annualBillAfter)} € / rok`,
  payback: `cca ${MODEL_WITH_BATTERY.paybackYears.replace('.', ',')} roka`,
};

export const ModelSubsidySection: React.FC = () => {
  return (
    <section
      id="dotacie"
      aria-labelledby="model-dotacie-heading"
      className="py-14 sm:py-18 bg-slate-900 text-white relative scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (alternates with left-aligned Hero) */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <h2 id="model-dotacie-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Modelová úspora a štátne dotácie SIEA
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Priemerná slovenská domácnosť minie cca 3,3 MWh elektriny ročne. Model počítame s rezervou na 3,5 MWh. Modelová zostava 3,3 kWp pri sadzbe 0,18 €/kWh a dotácii 1 000 € – hlavný model bez batérie, batéria ako voliteľný doplnok. Pomôžeme vám s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span> bez administratívneho poplatku.
          </p>
        </ScrollReveal>

        {/* Unified Model + Subsidy Surface */}
        <ScrollReveal delay={80}>
          <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Model Savings Breakdown */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center shrink-0">
                    <BoltIcon className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">Modelová zostava pre rodinný dom</h3>
                    <p className="text-xs sm:text-sm text-slate-400">3,3 kWp • spotreba 3,5 MWh/rok (s rezervou) • bez batérie</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-lg tabular-nums">
                  0,18 €/kWh
                </span>
              </div>

              <div data-ui="model-variant-bez-baterie" className="bg-amber-400/10 p-5 sm:p-6 rounded-xl space-y-3">
                <h4 className="text-sm font-bold text-white">Modelová zostava bez batérie</h4>
                <div>
                  <p className="text-xs font-semibold text-emerald-400">Odhadovaná ročná úspora</p>
                  <p className="text-3xl sm:text-4xl font-black text-emerald-400 mt-0.5 tabular-nums">
                    <AnimatedCounter value={MAIN_MODEL.savings} suffix=" € / rok" />
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm text-slate-300">Investícia po dotácii <strong className="text-white tabular-nums">{MAIN_MODEL.investment}</strong></p>
                  <p className="text-sm text-slate-300 tabular-nums">
                    Ročný účet pred FVE <strong className="text-white">{MAIN_MODEL.billBefore}</strong> → s FVE <strong className="text-emerald-400">{MAIN_MODEL.billAfter}</strong> (+ príjem z prebytkov <strong className="text-amber-300">{MAIN_MODEL.surplusIncome}</strong>)
                  </p>
                  <p className="text-base font-bold text-white tabular-nums">Návratnosť {MAIN_MODEL.payback}</p>
                </div>
              </div>

              <div data-ui="model-bill-strip" className="bg-slate-900 p-4 sm:p-5 rounded-xl space-y-2.5">
                <h4 className="text-sm font-bold text-white">Porovnanie ročného účtu</h4>
                <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                  <span>Účet dnes</span>
                  <strong className="text-white tabular-nums shrink-0">{BILL_STRIP.before} € / rok</strong>
                </div>
                <div className="h-3 rounded-full bg-slate-500 w-full" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                  <span>Účet s FVE</span>
                  <strong className="text-amber-400 tabular-nums shrink-0">{BILL_STRIP.after} € / rok</strong>
                </div>
                <div className="h-3 rounded-full bg-slate-800 overflow-hidden flex" aria-hidden="true">
                  <div className="h-full bg-amber-400" style={{ width: `${BILL_STRIP.afterPct}%` }} />
                  {BILL_STRIP.surplusPct > 0 && <div className="h-full bg-emerald-400" style={{ width: `${BILL_STRIP.surplusPct}%` }} />}
                </div>
                <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 shrink-0" aria-hidden="true" />
                    Príjem z prebytkov (osobitne)
                  </span>
                  <strong className="text-emerald-400 tabular-nums shrink-0">{BILL_STRIP.surplus} € / rok</strong>
                </div>
              </div>

              <div data-ui="model-variant-s-bateriou" className="bg-slate-900 border border-emerald-400/20 p-4 rounded-xl flex items-start gap-3">
                <BatteryIcon className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white">Batéria ako doplnok:</strong> záloha pri výpadku a večerná spotreba. Investícia po dotácii {BATTERY_MODEL.investment}, <span className="text-emerald-400 font-semibold">úspora {BATTERY_MODEL.savings} € / rok</span> ({BATTERY_MODEL.directSavings} € vlastná spotreba + {BATTERY_MODEL.surplusIncome} € prebytky), účet s FVE {BATTERY_MODEL.billAfter}, návratnosť {BATTERY_MODEL.payback}.
                </p>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Zdroj priemeru 3,3 MWh: Eurostat 2024 (domácnosti SR spolu 5 764 GWh, cca 1,73 mil. domácností); modelových 3,5 MWh je zámerná rezerva. Modelový výpočet je orientačný, nie záväzná ponuka.
              </p>
            </div>

            {/* Right: Integrated SIEA Subsidy Figures inside the same model card */}
            <div className="lg:col-span-5 bg-slate-900 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <ShieldIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <h3 className="text-lg font-bold text-white">Štátne dotácie SIEA v modeli</h3>
              </div>

              <p className="text-base text-slate-300 leading-relaxed">
                Pomôžeme vám s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span>. Pripravíme technické podklady, revíznu správu a doklady k žiadosti. Registráciu, rezerváciu prostriedkov aj úplnú žiadosť podáva domácnosť; príspevok SIEA vypláca priamo na jej účet.
              </p>

              <dl className="space-y-2.5 text-sm">
                <div className="bg-slate-950 rounded-lg px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-300"><span className="text-emerald-400">Zelená domácnostiam</span></dt>
                  <dd className="text-right">
                    <span className="block font-black text-emerald-400 text-base tabular-nums">do 1 000 €</span>
                    <span className="block text-xs text-slate-400 tabular-nums">so zvýhodnením do 1 150 €</span>
                  </dd>
                </div>
                <div className="bg-slate-950 rounded-lg px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-300">Zelená podnikom (B2B)</dt>
                  <dd className="font-black text-white text-base tabular-nums">do 50 %</dd>
                </div>
                <div className="bg-slate-950 rounded-lg px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-300">Vybavenie dotácie SIEA</dt>
                  <dd className="font-black text-white text-base tabular-nums">0 € poplatok</dd>
                </div>
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ModelSubsidySection;
