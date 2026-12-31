import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { COMPANY_DETAILS } from '@/constants/company';
import { calculateSolarEstimate } from '@/lib/calculator';
import {
  SunIcon,
  BatteryIcon,
  BoltIcon,
  CarIcon,
  CheckIcon,
  HomeIcon,
  BuildingOfficeIcon,
  AlertCircleIcon,
} from '@/components/icons';

export interface CalculatorSectionProps {
  className?: string;
  defaultPropertyType?: 'home' | 'business';
  defaultAnnualMwh?: number;
  defaultMonthlyBill?: number;
}

const PHONE_REGEX = /^[+0-9\s-]{9,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  className = '',
  defaultPropertyType = 'home',
  defaultAnnualMwh,
  defaultMonthlyBill = 140,
}) => {
  const [propertyType, setPropertyType] = useState<'home' | 'business'>(defaultPropertyType);
  const [annualMwh, setAnnualMwh] = useState<number>(
    defaultAnnualMwh || (defaultPropertyType === 'home' ? 3.5 : 35.0)
  );
  const [hasBattery, setHasBattery] = useState<boolean>(false);
  const [hasEV, setHasEV] = useState<boolean>(false);
  const [hasSubsidyBonus, setHasSubsidyBonus] = useState<boolean>(false);

  // Quick inquiry form state
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [bUrl, setBUrl] = useState<string>(''); // Honeypot spam trap
  const [gdprConsent, setGdprConsent] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handlePropertyTypeChange = (newType: 'home' | 'business') => {
    setPropertyType(newType);
    if (newType === 'home' && annualMwh > 20) {
      setAnnualMwh(3.5);
    } else if (newType === 'business' && annualMwh < 10) {
      setAnnualMwh(35.0);
    }
  };

  // --- MK-2.0 VZORCE A PREPOČTY (zdieľaný výpočet so serverom) ---
  const {
    annualKwh,
    monthlyEquivalent,
    annualBillBefore,
    annualBillAfter,
    recommendedKwp,
    producedMwh,
    directSavings,
    surplusIncome,
    estimatedSavings,
    estimatedSubsidy,
    netPrice,
    paybackYears,
  } = calculateSolarEstimate({
    propertyType,
    annualMwh,
    hasBattery,
    hasEV,
    hasSubsidyBonus,
  });

  const sliderMin = propertyType === 'home' ? 1.0 : 10.0;
  const sliderMax = propertyType === 'home' ? 20.0 : 250.0;
  const sliderStep = propertyType === 'home' ? 0.1 : 5.0;
  const sliderProgressPct = Math.min(
    100,
    Math.max(0, ((annualMwh - sliderMin) / (sliderMax - sliderMin)) * 100)
  );

  const presets = propertyType === 'home'
    ? [
        { label: '3,5 MWh', value: 3.5, desc: 'Priemer s rezervou' },
        { label: '5,5 MWh', value: 5.5, desc: 'Väčší dom' },
        { label: '8,0 MWh', value: 8.0, desc: 'Klíma / vykurovanie' },
        { label: '12,0 MWh', value: 12.0, desc: 'Väčšia rodina' },
      ]
    : [
        { label: '25 MWh', value: 25.0, desc: 'Kancelárie' },
        { label: '50 MWh', value: 50.0, desc: 'Dielňa / sklad' },
        { label: '100 MWh', value: 100.0, desc: 'Stredná výroba' },
        { label: '200 MWh', value: 200.0, desc: 'Priemyselný areál' },
      ];

  const formattedAnnualMwh = annualMwh.toLocaleString('sk-SK', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const formattedRecommendedKwp = recommendedKwp.toLocaleString('sk-SK');
  const formattedProducedMwh = producedMwh.toLocaleString('sk-SK');
  const formattedPaybackYears = paybackYears.replace('.', ',');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Prosím, zadajte vaše platné meno a priezvisko (aspoň 2 znaky).');
      return;
    }

    const trimmedPhone = phone.trim();
    if (!PHONE_REGEX.test(trimmedPhone)) {
      setErrorMsg('Prosím, zadajte platné telefónne číslo (napr. +421 900 123 456).');
      return;
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Prosím, zadajte platnú e-mailovú adresu.');
      return;
    }

    if (!gdprConsent) {
      setErrorMsg('Pre odoslanie dopytu musíte potvrdiť súhlas so spracovaním osobných údajov.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail || undefined,
          city: city.trim() || undefined,
          propertyType,
          annualMwh,
          hasBattery,
          hasEV,
          hasSubsidyBonus: propertyType === 'home' ? hasSubsidyBonus : false,
          b_url: bUrl,
          source: 'calculator_section',
          service: propertyType === 'home' ? 'fotovoltika-dom' : 'fotovoltika-firma',
        }),
      });

      let data: { success?: boolean; emailSent?: boolean; leadId?: string; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok && data.success && data.emailSent !== false) {
        setSubmitted(true);
        setSubmittedLeadId(data.leadId || `LEAD-${Date.now()}`);
      } else {
        setErrorMsg(
          data.message ||
            `Dopyt sa nepodarilo elektronicky odoslať. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`
        );
      }
    } catch {
      setErrorMsg(
        `Nastala chyba spojenia so serverom. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="kalkulacka" className={`py-14 sm:py-18 bg-slate-950 text-slate-100 relative scroll-mt-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Eyebrow Pill #2 of max 3, centered) */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold">
            <BoltIcon className="w-4 h-4 text-amber-400" />
            <span>Interaktívna kalkulácia úspor</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Vypočítajte si výkon, úsporu a štátnu dotáciu
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Nastavte svoju ročnú spotrebu a zistite orientačnú úsporu, návratnosť aj výšku príspevku SIEA (do 1 000 €, so zvýhodnením do 1 150 € z programu <span className="text-emerald-400">Zelená domácnostiam</span>, resp. Zelená podnikom).
          </p>
        </div>

        {/* Krátke vysvetlenie dotácie pri kalkulačke */}
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10 bg-slate-900 rounded-2xl p-5 sm:p-6 text-sm sm:text-base text-slate-300 leading-relaxed">
          <p className="font-bold text-white mb-1.5">Ako funguje dotácia <span className="text-emerald-400">Zelená domácnostiam</span></p>
          <p>
            Pomôžeme vám s vybavením dotácie. Žiadosť podáva domácnosť, o príspevku rozhoduje a vypláca ho SIEA. Schválenie nemožno sľúbiť. Príspevok je do 1 000 €, so zvýhodnením do 1 150 €.
          </p>
        </div>

        {/* Main Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800/80 rounded-3xl p-6 sm:p-8 space-y-7">
            
            {/* 1. Property Type Toggle */}
            <div className="space-y-3" role="group" aria-labelledby="calc-property-heading">
              <div id="calc-property-heading" className="text-sm font-medium text-slate-300 flex items-center justify-between">
                <span>1. Typ nehnuteľnosti</span>
                <span className="text-xs text-slate-400 font-normal">Zvoľte kategóriu</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-pressed={propertyType === 'home'}
                  onClick={() => handlePropertyTypeChange('home')}
                  className={`min-h-[48px] py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 border transition-colors cursor-pointer active:scale-[0.98] ${
                    propertyType === 'home'
                      ? 'bg-amber-400/15 text-white border-amber-400 font-black'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:text-white'
                  }`}
                >
                  <HomeIcon className="w-4 h-4 text-amber-400" />
                  <span>Rodinný dom</span>
                </button>
                <button
                  type="button"
                  aria-pressed={propertyType === 'business'}
                  onClick={() => handlePropertyTypeChange('business')}
                  className={`min-h-[48px] py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 border transition-colors cursor-pointer active:scale-[0.98] ${
                    propertyType === 'business'
                      ? 'bg-orange-400/15 text-white border-orange-400 font-black'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-orange-400/40 hover:text-white'
                  }`}
                >
                  <BuildingOfficeIcon className="w-4 h-4 text-orange-400" />
                  <span>Firma / Objekt</span>
                </button>
              </div>
            </div>

            {/* 2. Annual Electricity Consumption Slider (MWh) */}
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-2">
                <div>
                  <label htmlFor="calc-annual-mwh" className="text-sm font-medium text-slate-300 block">
                    2. Ročná spotreba elektriny v MWh
                  </label>
                  <span className="text-xs text-slate-300">Údaj z ročného vyúčtovania alebo faktúry</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums whitespace-nowrap">
                  {formattedAnnualMwh} MWh <span className="text-xs font-normal text-slate-300">/ rok</span>
                </div>
              </div>

              <input
                id="calc-annual-mwh"
                type="range"
                min={sliderMin}
                max={sliderMax}
                step={sliderStep}
                value={annualMwh}
                aria-valuetext={`${formattedAnnualMwh} MWh ročne`}
                onChange={(e) => setAnnualMwh(parseFloat(e.target.value))}
                style={{ '--range-progress': `${sliderProgressPct}%` } as React.CSSProperties}
                className="marvol-range w-full"
              />

              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>{propertyType === 'home' ? '1,0 MWh' : '10 MWh'}</span>
                <span>{propertyType === 'home' ? '3,5 MWh' : '50 MWh'}</span>
                <span>{propertyType === 'home' ? '12 MWh' : '125 MWh'}</span>
                <span>{propertyType === 'home' ? '20 MWh+' : '250 MWh+'}</span>
              </div>

              {/* Equivalence subtitle */}
              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/70 text-xs text-slate-300 flex items-center justify-between">
                <span>
                  Ročne: <strong className="text-white">{annualKwh.toLocaleString('sk-SK')} kWh</strong>
                </span>
                <span className="text-slate-300">
                  Mesačná platba: cca <strong className="text-amber-300">{monthlyEquivalent} € / mes.</strong>
                </span>
              </div>

              {/* Quick Presets */}
              <div className="pt-1">
                <div className="text-sm font-medium text-slate-300 mb-2">
                  Rýchla predvoľba spotreby:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Rýchla predvoľba spotreby">
                  {presets.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      aria-pressed={annualMwh === preset.value}
                      onClick={() => setAnnualMwh(preset.value)}
                      className={`min-h-[48px] py-2.5 px-2.5 rounded-xl border text-center transition-colors cursor-pointer text-sm ${
                        annualMwh === preset.value
                          ? 'bg-amber-400/20 border-amber-400 text-amber-300 font-bold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold">{preset.label}</div>
                      <div className={`text-[13px] truncate mt-0.5 ${annualMwh === preset.value ? 'text-amber-100' : 'text-slate-300'}`}>{preset.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Technology Toggles: BESS Battery, EV Wallbox */}
            <div className="space-y-3 pt-1" role="group" aria-labelledby="calc-tech-heading">
              <div id="calc-tech-heading" className="text-sm font-medium text-slate-300 block">
                3. Technológie &amp; akumulácia
              </div>

              {/* BESS Battery Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={hasBattery}
                onClick={() => setHasBattery(!hasBattery)}
                className={`w-full min-h-[56px] p-4 rounded-2xl border text-left transition-colors duration-200 flex items-center justify-between cursor-pointer active:scale-[0.99] ${
                  hasBattery
                    ? 'border-emerald-400/50 bg-emerald-400/10'
                    : 'border-slate-800 bg-slate-950/60 hover:border-emerald-400/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${hasBattery ? 'bg-emerald-400/20 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                    <BatteryIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm flex items-center gap-1.5">
                      <span>Batériové úložisko LiFePO4 (BESS)</span>
                      {hasBattery && <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />}
                    </p>
                    <p className="text-xs text-slate-300">Uloženie prebytkov na noc a záloha UPS pri výpadku</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${hasBattery ? 'bg-emerald-400 border-emerald-400 text-slate-950 font-bold' : 'border-slate-700 bg-slate-900'}`}>
                  {hasBattery && <CheckIcon className="w-3.5 h-3.5 text-slate-950" />}
                </div>
              </button>

              {/* EV Wallbox Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={hasEV}
                onClick={() => setHasEV(!hasEV)}
                className={`w-full min-h-[56px] p-4 rounded-2xl border text-left transition-colors duration-200 flex items-center justify-between cursor-pointer active:scale-[0.99] ${
                  hasEV
                    ? 'border-teal-400/50 bg-teal-400/10'
                    : 'border-slate-800 bg-slate-950/60 hover:border-teal-400/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${hasEV ? 'bg-teal-400/20 text-teal-400' : 'bg-slate-900 text-slate-400'}`}>
                    <CarIcon className="w-5 h-5 text-teal-400 shrink-0" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm flex items-center gap-1.5">
                      <span>
                        {propertyType === 'home'
                          ? 'Wallbox nabíjanie elektromobilu (+1,5 kWp)'
                          : 'Wallbox nabíjanie elektromobilu'}
                      </span>
                      {hasEV && <CheckIcon className="w-3.5 h-3.5 text-teal-400" />}
                    </p>
                    <p className="text-xs text-slate-300">Inteligentné nabíjanie zo slnečných prebytkov</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${hasEV ? 'bg-teal-400 border-teal-400 text-slate-950 font-bold' : 'border-slate-700 bg-slate-900'}`}>
                  {hasEV && <CheckIcon className="w-3.5 h-3.5 text-slate-950" />}
                </div>
              </button>

              {/* SIEA +15 % Bonus Toggle (Home only, OFF by default) */}
              {propertyType === 'home' && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={hasSubsidyBonus}
                  onClick={() => setHasSubsidyBonus(!hasSubsidyBonus)}
                  className={`w-full min-h-[56px] p-4 rounded-2xl border text-left transition-colors duration-200 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] ${
                    hasSubsidyBonus
                      ? 'border-emerald-400/40 bg-emerald-400/10'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${hasSubsidyBonus ? 'bg-emerald-400/20 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                      <SunIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-white text-sm flex items-center gap-1.5 flex-wrap">
                        <span>Zvýhodnenie dotácie +15 % (575 €/kW)</span>
                        {hasSubsidyBonus && <CheckIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </p>
                      <p className="text-xs text-slate-300 leading-snug mt-0.5">
                        Oblasť riadenia kvality ovzdušia (ORKO) alebo ukončenie kúrenia tuhým palivom (max. 1 150 €)
                      </p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${hasSubsidyBonus ? 'bg-emerald-400 border-emerald-400 text-slate-950 font-bold' : 'border-slate-700 bg-slate-900'}`}>
                    {hasSubsidyBonus && <CheckIcon className="w-3.5 h-3.5 text-slate-950" />}
                  </div>
                </button>
              )}

            </div>

            {/* Interactive Live Savings & Payback Chart (balanced under controls on left column) */}
            {(() => {
              const horizonYears = 15;
              const savings15y = estimatedSavings * horizonYears;
              const netBenefit15y = savings15y - netPrice;
              const maxScale = Math.max(savings15y, netPrice, 1);
              const paybackNum = parseFloat(paybackYears) || 0;
              const breakEvenX = Math.min(Math.max((paybackNum / horizonYears) * 320, 12), 308);
              const netLineY = 108 - Math.min((netPrice / maxScale) * 86, 86);
              const endSavingsY = 108 - Math.min((savings15y / maxScale) * 86, 86);
              const afterPct = annualBillBefore > 0 ? Math.max(Math.round((annualBillAfter / annualBillBefore) * 100), 6) : 12;
              const surplusPct = annualBillBefore > 0 && surplusIncome > 0
                ? Math.min(Math.max(Math.round((surplusIncome / annualBillBefore) * 100), 3), 100 - afterPct)
                : 0;
              const surplusHighlighted = hasEV || hasBattery;

              return (
                <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 space-y-3" data-ui="calc-chart">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-bold text-white">Priebeh návratnosti za 15 rokov</span>
                    <span className={`${netBenefit15y >= 0 ? 'text-emerald-400' : 'text-amber-400'} font-bold tabular-nums`}>
                      Čistý prínos: {netBenefit15y >= 0 ? '+' : ''}{netBenefit15y.toLocaleString('sk-SK')} €
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 360 128"
                    role="img"
                    aria-label={`Graf návratnosti investície ${netPrice.toLocaleString('sk-SK')} eur pri ročnej úspore ${estimatedSavings.toLocaleString('sk-SK')} eur, návratnosť ${formattedPaybackYears} roka`}
                    className="w-full h-auto block"
                  >
                    <line x1="20" y1="108" x2="340" y2="108" stroke="#334155" strokeWidth="1" />
                    <line
                      x1="20"
                      y1={netLineY}
                      x2="340"
                      y2={netLineY}
                      stroke="#f59e0b"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <polygon
                      points={`20,108 340,${endSavingsY} 340,108`}
                      fill="#10b981"
                      fillOpacity="0.16"
                    />
                    <line
                      x1="20"
                      y1="108"
                      x2="340"
                      y2={endSavingsY}
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {paybackNum > 0 && paybackNum <= horizonYears && (
                      <g>
                        <line
                          x1={20 + breakEvenX}
                          y1={netLineY}
                          x2={20 + breakEvenX}
                          y2="108"
                          stroke="#fbbf24"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                        <circle cx={20 + breakEvenX} cy={netLineY} r="4.5" fill="#fbbf24" stroke="#020617" strokeWidth="1.5" />
                      </g>
                    )}
                    <text x="20" y="123" fill="#94a3b8" fontSize="11">0 r.</text>
                    <text x="172" y="123" fill="#94a3b8" fontSize="11">7,5 r.</text>
                    <text x="312" y="123" fill="#94a3b8" fontSize="11">15 r.</text>
                    <text x="24" y={Math.max(netLineY - 5, 13)} fill="#fbbf24" fontSize="11" fontWeight="700">
                      Investícia {netPrice.toLocaleString('sk-SK')} €
                    </text>
                    <text x="336" y={Math.max(endSavingsY - 5, 13)} textAnchor="end" fill="#34d399" fontSize="11" fontWeight="700">
                      Úspora {savings15y.toLocaleString('sk-SK')} €
                    </text>
                  </svg>

                  {/* Compact Annual Cost Bar Comparison */}
                  <div className="space-y-1.5 pt-2 text-[13px]">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Ročný účet bez FVE</span>
                      <span className="font-bold tabular-nums">{annualBillBefore.toLocaleString('sk-SK')} €</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-slate-500 rounded-full w-full" />
                    </div>
                    <div className="flex items-center justify-between text-slate-200 pt-1">
                      <span>Ročný účet s fotovoltikou</span>
                      <span className="font-bold text-amber-400 tabular-nums" data-testid="calc-annual-bill-after">{annualBillAfter.toLocaleString('sk-SK')} €</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden flex" data-ui="calc-bill-strip">
                      <div
                        className="h-full bg-amber-400 transition-[width] duration-300 ease-out"
                        style={{ width: `${afterPct}%` }}
                      />
                      {surplusPct > 0 && (
                        <div
                          className="h-full bg-emerald-400 transition-[width] duration-300 ease-out"
                          style={{ width: `${surplusPct}%` }}
                        />
                      )}
                    </div>
                    <div
                      className={`flex items-center justify-between gap-3 text-slate-200 pt-2 mt-1 border-t border-slate-800/80 ${surplusHighlighted ? 'rounded-lg bg-emerald-400/10 px-3 py-2' : ''}`}
                      data-ui="calc-surplus-row"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 shrink-0" aria-hidden="true" />
                        Príjem z prebytkov (0,08 €/kWh)
                      </span>
                      <span className="font-bold text-emerald-400 tabular-nums shrink-0" data-testid="calc-surplus-income">+{surplusIncome.toLocaleString('sk-SK')} € / rok</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-snug pt-0.5">
                      Ročný účet znižuje priama úspora z vlastnej spotreby ({directSavings.toLocaleString('sk-SK')} €); dokup zo siete a fixné poplatky zostávajú.
                    </p>
                  </div>
                </div>
              );
            })()}

          </div>

          {/* Results & Lead Form Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative bg-slate-900 rounded-3xl p-6 sm:p-8 space-y-7">
            
            {/* Calculation Summary KPIs */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <SunIcon className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Odhadovaný výkon a návratnosť investície</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {/* 1. Recommended Power */}
                <div className="bg-slate-950 p-4 rounded-2xl">
                  <p className="text-xs text-slate-300 font-medium">Odporúčaný výkon</p>
                  <p className="text-xl sm:text-2xl font-black text-white mt-1 tabular-nums">{formattedRecommendedKwp} kWp</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">cca {Math.round(recommendedKwp * 2.2)} panelov (~{formattedProducedMwh} MWh/rok)</p>
                </div>

                {/* 2. Annual Savings */}
                <div className="bg-slate-950 p-4 rounded-2xl">
                  <p className="text-xs text-slate-300 font-medium">Ročná úspora</p>
                  <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-1 tabular-nums">{estimatedSavings.toLocaleString('sk-SK')} € / rok</p>
                  <p className="text-xs text-slate-300 mt-0.5 tabular-nums leading-snug">
                    {directSavings.toLocaleString('sk-SK')} € vlastná spotreba + {surplusIncome.toLocaleString('sk-SK')} € prebytky
                  </p>
                </div>

                {/* 3. State Subsidy */}
                <div className="bg-slate-950 p-4 rounded-2xl">
                  <p className="text-xs text-slate-300 font-medium">Štátna dotácia SIEA</p>
                  <p className="text-xl sm:text-2xl font-black text-amber-400 mt-1 tabular-nums" data-testid="calc-subsidy-value">
                    {estimatedSubsidy > 0 ? `${estimatedSubsidy.toLocaleString('sk-SK')} €` : (propertyType === 'home' ? '0 €' : 'Zelená podnikom')}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    {propertyType === 'home'
                      ? (hasSubsidyBonus
                          ? '575 €/kW (+15 %), max. 2 kW (do 1 150 €)'
                          : '500 €/kW, max. 2 kW (so zvýhodnením až 1 150 €)')
                      : 'B2B podpora do 50 %'}
                  </p>
                </div>

                {/* 4. Payback Period */}
                <div className="bg-slate-950 p-4 rounded-2xl">
                  <p className="text-xs text-slate-300 font-medium">Odhadovaná návratnosť</p>
                  <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-1 tabular-nums" data-testid="calc-payback-value">{formattedPaybackYears} roka</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">životnosť panelov 25+ rokov</p>
                </div>

                {/* 5. Net Price After Subsidy */}
                <div className="bg-amber-400/10 p-4 rounded-2xl col-span-2 sm:col-span-2">
                  <p className="text-sm font-semibold text-amber-400">Odhad investície po štátnej dotácii pre zvolenú konfiguráciu</p>
                  <p className="text-2xl font-black text-white mt-0.5 tabular-nums" data-testid="calc-netprice-value">cca {netPrice.toLocaleString('sk-SK')} €</p>
                  <p className="text-[13px] text-slate-300 mt-0.5">Vrátane montáže, hybridného striedača, revízie a pomoci s vybavením dotácie SIEA</p>
                  <p className="text-[13px] text-slate-300 mt-2" data-testid="calc-estimate-disclaimer">
                    Ide o odhad, presná cena po obhliadke. V odhade nie sú zahrnuté špecifiká strechy a rozvádzača ani iné úpravy zistené až na mieste.
                  </p>
                </div>
              </div>
            </div>

            {/* Dynamic Visual Setup Strip with Authentic Image Thumbnails */}
            <div className="pt-2">
              <div className="text-sm font-medium text-slate-300 mb-3 flex items-center justify-between">
                <span>Konfigurácia obsahuje</span>
                <span className={`${hasBattery ? 'text-emerald-400' : 'text-amber-400'} font-semibold text-xs`}>
                  {hasBattery ? 'Hybridná zostava s batériou' : 'On-Grid fotovoltická zostava'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {/* 1. Solar Panels */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                    <SmartImage
                      src="/realizacie/detail-panely-zblizka.jpg"
                      alt="Detail fotovoltických panelov zblízka"
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">Solárne panely</div>
                    <div className="text-[11px] text-slate-300 truncate">{formattedRecommendedKwp} kWp výkon</div>
                  </div>
                </div>

                {/* 2. Inverter */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                    <SmartImage
                      src="/realizacie/bess-striedac.jpg"
                      alt="Hybridný striedač fotovoltického systému"
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">3F Hybridný menič</div>
                    <div className="text-[10px] text-slate-400 truncate">Záložný výstup EPS</div>
                  </div>
                </div>

                {/* 3. LiFePO4 Battery */}
                {hasBattery ? (
                  <div className="p-2.5 rounded-xl bg-emerald-400/10 border border-emerald-400/30 flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-emerald-400/20">
                      <SmartImage
                        src="/realizacie/bess-baterie.jpg"
                        alt="Batériové moduly LiFePO4 úložiska"
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-emerald-300 truncate">LiFePO4 Batéria</div>
                      <div className="text-[10px] text-slate-400 truncate">6 000+ cyklov</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-slate-950/40 border border-dashed border-slate-800 flex items-center gap-2.5 opacity-75">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                      <BatteryIcon className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-300 truncate">Bez batérie</div>
                      <div className="text-[10px] text-slate-400 truncate">Možnosť doplniť</div>
                    </div>
                  </div>
                )}

                {/* 4. EV Wallbox (if active) */}
                {hasEV && (
                  <div className="p-2.5 rounded-xl bg-teal-400/10 border border-teal-400/30 flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-teal-400/20">
                      <SmartImage
                        src="/realizacie/detail-zapojenie.jpg"
                        alt="Zapojenie rozvádzača pre nabíjanie elektromobilu"
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-teal-300 truncate">Smart EV Wallbox</div>
                      <div className="text-[10px] text-slate-400 truncate">11/22 kW nabíjanie</div>
                    </div>
                  </div>
                )}

                {/* 6. Official Revision (distinct real switchboard photo from Wallbox) */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                    <SmartImage
                      src="/realizacie/detail-rozvadzac.jpg"
                      alt="Detail elektrického rozvádzača s istiacimi a meracími prvkami pre revíziu OPOS"
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">Revízia OPOS</div>
                    <div className="text-[11px] text-slate-300 truncate">§ 24 a distribúcia</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="pt-6">
              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-slate-950 font-bold mx-auto">
                    <CheckIcon className="w-6 h-6 text-slate-950" strokeWidth={2.5} />
                  </div>
                  <h4 className="text-lg font-bold text-white">Ďakujeme! Váš dopyt bol úspešne odoslaný.</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Váš dopyt evidujeme pod kódom{' '}
                    <span className="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">{submittedLeadId}</span>. Náš technik vás bude kontaktovať do 48 hodín s presnou cenovou ponukou a dohodnutím bezplatnej obhliadky.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h4 className="text-base font-bold text-white">
                    Získať nezáväznú ponuku &amp; obhliadku ZDARMA
                  </h4>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="bg-rose-500/10 border border-rose-500/30 p-3.5 rounded-xl text-xs text-rose-200 space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircleIcon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                      <div className="pl-6 flex flex-wrap gap-x-4 gap-y-1 text-rose-100 font-semibold">
                        <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="underline hover:text-amber-300 whitespace-nowrap">
                          {COMPANY_DETAILS.contact.phone}
                        </a>
                        <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="underline hover:text-amber-300">
                          {COMPANY_DETAILS.contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Honeypot field for bot protection */}
                  <div className="hidden" aria-hidden="true" style={{ display: 'none', position: 'absolute', left: '-9999px' }}>
                    <label htmlFor="calc_b_url">Nechajte toto pole prázdne</label>
                    <input
                      id="calc_b_url"
                      type="text"
                      name="b_url"
                      tabIndex={-1}
                      autoComplete="off"
                      value={bUrl}
                      onChange={(e) => setBUrl(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="calc-name" className="block text-xs font-semibold text-slate-200 mb-1">
                        Meno a priezvisko <span className="text-amber-400">*</span>
                      </label>
                      <input
                        id="calc-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ján Novák"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="calc-phone" className="block text-xs font-semibold text-slate-200 mb-1">
                        Telefónne číslo <span className="text-amber-400">*</span>
                      </label>
                      <input
                        id="calc-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+421 900 123 456"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="calc-email" className="block text-xs font-semibold text-slate-200 mb-1">
                        E-mailová adresa <span className="font-normal text-slate-300">(nepovinné)</span>
                      </label>
                      <input
                        id="calc-email"
                        type="email"
                        autoComplete="email"
                        placeholder="jan.novak@priklad.sk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="calc-city" className="block text-xs font-semibold text-slate-200 mb-1">
                        Mesto / Obec realizácie <span className="font-normal text-slate-300">(nepovinné)</span>
                      </label>
                      <input
                        id="calc-city"
                        type="text"
                        autoComplete="address-level2"
                        placeholder="napr. Martin, Žilina, Vrútky..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1 min-h-[44px]">
                    <input
                      type="checkbox"
                      id="gdpr-calc"
                      required
                      checked={gdprConsent}
                      onChange={(e) => setGdprConsent(e.target.checked)}
                      className="w-5 h-5 mt-0.5 accent-amber-400 rounded cursor-pointer shrink-0"
                    />
                    <label htmlFor="gdpr-calc" className="text-xs text-slate-300 leading-snug cursor-pointer select-none">
                      Súhlasím so spracovaním osobných údajov spoločnosťou Marvol s. r. o. podľa{' '}
                      <Link href="/ochrana-osobnych-udajov" target="_blank" className="text-amber-400 underline hover:text-amber-300">
                        Zásad GDPR
                      </Link>{' '}
                      pre účely vypracovania bezplatnej cenovej ponuky. <span className="text-amber-400">*</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] py-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors text-sm disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <span>Odosielam dopyt...</span>
                    ) : (
                      <>
                        <span>Odoslať dopyt na obhliadku ZDARMA</span>
                        <CheckIcon className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;
