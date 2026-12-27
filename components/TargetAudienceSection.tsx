import React from 'react';
import Link from 'next/link';
import { HomeIcon, BuildingOfficeIcon, BatteryIcon, CheckIcon } from '@/components/icons';
import { SmartImage } from '@/components/SmartImage';
import { ScrollReveal } from '@/components/ScrollReveal';

export const TargetAudienceSection: React.FC = () => {
  return (
    <section
      id="target-groups"
      aria-labelledby="target-groups-heading"
      className="py-14 sm:py-18 bg-slate-950 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header (no eyebrow pill; alternates with centered ModelSubsidy & SolarFlow) */}
        <ScrollReveal className="max-w-2xl mb-10 sm:mb-12 space-y-3 text-left">
          <h2 id="target-groups-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Riešenia pre rodinné domy, firmy aj batériové úložiská
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Každý objekt má inú krivku spotreby. Zvoľte typ inštalácie a pozrite si technické detaily.
          </p>
        </ScrollReveal>

        {/* Asymmetric Layout: 1 Large Featured Card (Domácnosti) + 2 Smaller Stacked Cards (Firmy, BESS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Large Card: Domácnosti */}
          <ScrollReveal className="lg:col-span-7 flex">
            <article className="bg-slate-900 border border-amber-400/20 hover:border-amber-400/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full group transition-colors hover:bg-slate-900/90">
              <div className="space-y-5">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                  <SmartImage
                    src="/realizacie/realizacia-moderny-dom.jpg"
                    alt="Fotovoltické panely na šikmej streche moderného rodinného domu"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 z-10 text-xs font-semibold text-amber-300 bg-slate-950/90 border border-amber-400/30 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                    <HomeIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Dotácia do 1 000 € (so zvýhodnením do 1 150 €)</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <HomeIcon className="w-5 h-5 text-amber-400 shrink-0" />
                    <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-amber-300 transition-colors">
                      Domácnosti
                    </h3>
                  </div>
                  <p className="text-slate-300 text-base leading-relaxed">
                    Vlastná výroba elektriny zo strechy s batériou alebo virtuálnou batériou zníži vaše účty za elektrinu a ochráni rozpočet pred zdražovaním energií.
                  </p>
                </div>

                <ul className="space-y-2.5 pt-1 text-base text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                    <span>Fotovoltické zostavy od 3 kWp do 10 kWp s batériou alebo bez nej</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                    <span>Možnosť prepojenia s Wallboxom pre nabíjanie elektromobilu</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span className="font-semibold text-slate-200">Pomoc s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span> (SIEA) v cene</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <Link
                  href="/fotovoltika-pre-domacnosti"
                  className="inline-flex w-full sm:w-auto px-6 py-3.5 min-h-[48px] items-center justify-center font-bold text-sm rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors"
                >
                  Riešenia pre rodinné domy →
                </Link>
              </div>
            </article>
          </ScrollReveal>

          {/* Right Column: Two Smaller Compact Cards (Firmy + BESS) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Smaller Card 1: Firmy */}
            <ScrollReveal delay={80} className="flex-1 flex">
              <article className="bg-slate-900 border border-orange-400/20 hover:border-orange-400/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between w-full group transition-colors hover:bg-slate-900/90">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                      <SmartImage
                        src="/realizacie/firma-panorama-strechy.jpg"
                        alt="Fotovoltické panely na streche priemyselného objektu"
                        sizes="(max-width: 1024px) 100vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <BuildingOfficeIcon className="w-4 h-4 text-orange-400 shrink-0" />
                        <h3 className="text-xl font-black text-white group-hover:text-orange-300 transition-colors">
                          Firmy &amp; Priemysel
                        </h3>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Lokálne zdroje pre výrobné haly, sklady a administratívne budovy s podporou Zelená podnikom.
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-slate-200">
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>Lokálne fotovoltické zdroje od 10 kWp do 500+ kWp</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>Energetický audit a 3D simulácia výroby v PVSOL</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span className="font-semibold text-slate-200">Program Zelená podnikom (podpora do 50 %)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href="/fotovoltika-pre-firmy"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors min-h-[44px]"
                  >
                    <span>Riešenia pre firmy</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </ScrollReveal>

            {/* Smaller Card 2: Batériové úložiská BESS */}
            <ScrollReveal delay={140} className="flex-1 flex">
              <article className="bg-slate-900 border border-emerald-400/20 hover:border-emerald-400/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between w-full group transition-colors hover:bg-slate-900/90">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                      <SmartImage
                        src="/realizacie/bess-striedac.jpg"
                        alt="Hybridný striedač a batériové úložisko BESS v technickej miestnosti"
                        sizes="(max-width: 1024px) 100vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <BatteryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                        <h3 className="text-xl font-black text-white group-hover:text-emerald-300 transition-colors">
                          Batériové úložiská BESS
                        </h3>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Akumulácia prebytkov do LiFePO4 článkov, záložné napájanie EPS pri výpadku a vyrovnávanie špičiek.
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-slate-200">
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Kapacita od 5 kWh pre domy až po 500+ kWh pre firmy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Trojfázová záloha (UPS / EPS) pri výpadku verejnej siete</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Bezpečné LiFePO4 moduly so životnosťou nad 6 000 cyklov</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href="/bateriove-uloziska-bess"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors min-h-[44px]"
                  >
                    <span>Batériové úložiská BESS</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
