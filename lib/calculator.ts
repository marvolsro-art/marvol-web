/**
 * Single source of truth for Marvol MK-2.0 solar calculator formulas.
 * Shared between client UI (CalculatorSection.tsx) and server API (/api/lead)
 * so derived numbers (power, production, savings, price, subsidy, payback)
 * are always computed identically and verified authoritatively on the server.
 */

export type PropertyType = 'home' | 'business';

export interface SolarCalculationInput {
  propertyType: PropertyType;
  annualMwh: number;
  hasBattery: boolean;
  hasEV: boolean;
  hasSubsidyBonus?: boolean;
}

export interface SolarCalculationResult {
  propertyType: PropertyType;
  annualMwh: number;
  annualKwh: number;
  monthlyEquivalent: number;
  annualBillBefore: number;
  annualBillAfter: number;
  recommendedKwp: number;
  producedMwh: number;
  producedKwh: number;
  selfConsumptionRate: number;
  directSavings: number;
  surplusIncome: number;
  estimatedSavings: number;
  estimatedSystemPrice: number;
  estimatedSubsidy: number;
  netPrice: number;
  paybackYears: string;
  hasBattery: boolean;
  hasEV: boolean;
  hasSubsidyBonus: boolean;
}

export const CALC_LIMITS = {
  annualMwh: { min: 0.5, maxHome: 50, maxBusiness: 500 },
  annualKwh: { min: 500, maxHome: 50_000, maxBusiness: 500_000 },
  monthlyBill: { min: 10, max: 50_000 },
  recommendedKwp: { min: 0.5, max: 300 },
  estimatedSavings: { min: 0, max: 150_000 },
  netPrice: { min: 500, max: 1_000_000 },
  subsidyHomeMax: 1_150,
  subsidyGeneralMax: 100_000,
} as const;

export function calculateSolarEstimate(
  input: SolarCalculationInput
): SolarCalculationResult {
  const {
    propertyType,
    annualMwh,
    hasBattery,
    hasEV,
    hasSubsidyBonus = false,
  } = input;

  // 1. Ročná spotreba v kWh a orientačný ročný/mesačný účet pred FVE (MK-2.0 sadzba 0,18 € / kWh)
  const annualKwh = Math.round(annualMwh * 1000);
  const annualBillBefore = Math.round(annualKwh * 0.18);
  const monthlyEquivalent = Math.round((annualKwh * 0.18) / 12);

  // 2. Dimenzovanie výkonu podľa ročnej spotreby (1 kWp vyrobí v SR cca 1,07 MWh / 1 070 kWh)
  const baseKwp = annualMwh / 1.07;
  const evKwp = hasEV ? 1.5 : 0;
  const minKwp = propertyType === 'home' ? 1.0 : 10.0;
  const maxKwp = propertyType === 'home' ? 25.0 : 250.0;
  const recommendedKwp = Math.min(
    Math.max(
      Math.round((baseKwp + (propertyType === 'home' ? evKwp : 0)) * 10) / 10,
      minKwp
    ),
    maxKwp
  );

  // 3. Ročná výroba elektriny
  const producedMwh = Math.round(recommendedKwp * 1.07 * 100) / 100;
  const producedKwh = Math.round(producedMwh * 1000);

  // 4. Miera vlastnej spotreby, priama úspora na účte a príjem z prebytkov
  // (MK-2.0 sadzby: vlastná spotreba 0,18 € / kWh, prebytky 0,08 € / kWh)
  const selfConsumptionRate = hasBattery ? 0.8 : 0.55;
  const usableKwh = Math.min(producedKwh, annualKwh);
  const rawDirectSavings = usableKwh * selfConsumptionRate * 0.18;
  const excessKwh = Math.max(0, producedKwh - usableKwh * selfConsumptionRate);
  const rawSurplusIncome = excessKwh * 0.08;
  // Celková ročná úspora zahŕňa vlastnú spotrebu aj príjem z prebytkov.
  // Ročný účet s fotovoltikou znižuje iba priama úspora z vlastnej spotreby
  // (zvyšok zodpovedá nevyužitej spotrebe zo siete a fixným poplatkom, nikdy nie 0 €).
  const estimatedSavings = Math.round(rawDirectSavings + rawSurplusIncome);
  const directSavings = Math.round(rawDirectSavings);
  const surplusIncome = Math.max(0, estimatedSavings - directSavings);
  const annualBillAfter = Math.max(
    annualBillBefore - directSavings,
    annualBillBefore > 0 ? 1 : 0
  );

  // 5. Cena systému na kľúč (oprávnené výdavky pred dotáciou)
  const estimatedSystemPrice = Math.round(
    recommendedKwp * 1050 + (hasBattery ? 3300 : 0) + (hasEV ? 950 : 0)
  );

  // 6. Štátna dotácia SIEA – Zelená domácnostiam II (účinné od 21. 10. 2026):
  // Základná sadzba 500 €/kW, max. 2 kW (max. 1 000 €);
  // so zvýhodnením +15 % (ORKO alebo ukončenie kúrenia tuhým palivom) 575 €/kW, max. 2 kW (max. 1 150 €);
  // zároveň najviac 50 % oprávnených výdavkov, zaokrúhlené nadol na celé eurá.
  const effectiveBonus = propertyType === 'home' && hasSubsidyBonus;
  const subsidyRatePerKw = effectiveBonus ? 575 : 500;
  const supportedKw = Math.min(recommendedKwp, 2);
  const estimatedSubsidy =
    propertyType === 'home'
      ? Math.floor(
          Math.min(subsidyRatePerKw * supportedKw, estimatedSystemPrice * 0.5)
        )
      : 0;

  // 7. Investícia po dotácii a reálna návratnosť investície
  const netPrice = Math.max(estimatedSystemPrice - estimatedSubsidy, 0);
  const paybackYears =
    estimatedSavings > 0 ? (netPrice / estimatedSavings).toFixed(1) : '4.5';

  return {
    propertyType,
    annualMwh,
    annualKwh,
    monthlyEquivalent,
    annualBillBefore,
    annualBillAfter,
    recommendedKwp,
    producedMwh,
    producedKwh,
    selfConsumptionRate,
    directSavings,
    surplusIncome,
    estimatedSavings,
    estimatedSystemPrice,
    estimatedSubsidy,
    netPrice,
    paybackYears,
    hasBattery,
    hasEV,
    hasSubsidyBonus: effectiveBonus,
  };
}

/**
 * Derives annualMwh from provided consumption inputs on the server.
 */
export function resolveAnnualMwh(inputs: {
  annualMwh?: number;
  annualKwh?: number;
  monthlyBill?: number;
}): number | undefined {
  if (typeof inputs.annualMwh === 'number' && Number.isFinite(inputs.annualMwh)) {
    return Math.round(inputs.annualMwh * 100) / 100;
  }
  if (typeof inputs.annualKwh === 'number' && Number.isFinite(inputs.annualKwh)) {
    return Math.round((inputs.annualKwh / 1000) * 100) / 100;
  }
  if (
    typeof inputs.monthlyBill === 'number' &&
    Number.isFinite(inputs.monthlyBill)
  ) {
    const derivedMwh = (inputs.monthlyBill * 12) / 0.18 / 1000;
    return Math.round(derivedMwh * 10) / 10;
  }
  return undefined;
}
