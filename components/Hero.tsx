import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { scrollToHashElement } from '@/lib/scroll';
import {
  SunIcon,
  ShieldIcon,
  WrenchIcon,
  CurrencyEuroIcon,
  HomeIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  BoltIcon,
  AlertCircleIcon,
} from '@/components/icons';

export const Hero: React.FC = () => {
  const [heroCardTab, setHeroCardTab] = useState<'model' | 'photo'>('model');
  return (
    <section id="fotovoltika" className="relative pt-40 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 bg-hero-pattern overflow-hidden text-white">
      {/* Ambient Glow Effects (Anti-slop subtle illumination) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-sky-500/5 blur-[140px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-amber-400 text-xs sm:text-sm font-semibold">
              <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Fotovoltika, batériové úložiská a elektroinštalácie po celom Slovensku</span>
            </div>

            {/* Main Headline (max 2-line display hierarchy) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.12]">
              Fotovoltické elektrárne <span className="text-amber-400">pre domy aj firmy</span>
            </h1>

            {/* Subheading (>= 16px body copy) */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Spoločnosť <strong className="text-white font-semibold">Marvol s.r.o.</strong> zabezpečuje návrh, montáž a servis fotovoltických systémov, batériových úložísk BESS a elektroinštalácií – vrátane pripojenia do distribučnej siete a podkladov k dotáciám SIEA.
            </p>

            {/* Value Triggers (Guarantees & Compliance) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl text-xs font-medium text-slate-200">
                <CurrencyEuroIcon className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-left">
                  <strong className="block text-white font-semibold">Dotácia do 1 000 €</strong>
                  <span className="text-slate-400 text-[11px]">So zvýhodnením do 1 150 €</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl text-xs font-medium text-slate-200">
                <ShieldIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-left">
                  <strong className="block text-white font-semibold">Záruka 25 rokov</strong>
                  <span className="text-slate-400 text-[11px]">Lineárna garancia výkonu</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-900 p-3 rounded-xl text-xs font-medium text-slate-200">
                <WrenchIcon className="w-5 h-5 text-sky-400 shrink-0" />
                <div className="text-left">
                  <strong className="block text-white font-semibold">Vlastní montážnici</strong>
                  <span className="text-slate-400 text-[11px]">Certifikát MH SR & revízia</span>
                </div>
              </div>
            </div>

            {/* Dual CTAs (>= 48px touch targets) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#kalkulacka"
                onClick={(e) => {
                  if (scrollToHashElement('kalkulacka', 'smooth')) {
                    e.preventDefault();
                    window.history.replaceState(null, '', '#kalkulacka');
                  }
                }}
                className="px-7 py-3.5 sm:py-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors text-center flex items-center justify-center gap-2 min-h-[48px] tap-target-48 group"
              >
                <span>Nezáväzná kalkulácia úspor</span>
                <svg className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <Link
                href="/realizacie"
                className="px-7 py-3.5 sm:py-4 rounded-xl font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 hover:text-white border border-slate-700/80 transition-colors text-center flex items-center justify-center gap-2 min-h-[48px] tap-target-48"
              >
                <span>Naše realizácie</span>
              </Link>
            </div>

            {/* Quick Navigation Jump Pills to Primary Subpages */}
            <div className="pt-6 space-y-2">
              <p className="text-sm font-semibold text-slate-400 text-center lg:text-left">
                Rýchly výber riešenia:
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <Link
                  href="/fotovoltika-pre-domacnosti"
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-slate-300 hover:text-white text-xs font-medium transition-colors min-h-[48px] tap-target-48"
                >
                  <HomeIcon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Rodinné domy</span>
                </Link>

                <Link
                  href="/fotovoltika-pre-firmy"
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 text-slate-300 hover:text-white text-xs font-medium transition-colors min-h-[48px] tap-target-48"
                >
                  <BuildingOfficeIcon className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Firmy &amp; priemysel</span>
                </Link>

                <Link
                  href="/bateriove-uloziska-bess"
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-emerald-400/50 text-slate-300 hover:text-white text-xs font-medium transition-colors min-h-[48px] tap-target-48"
                >
                  <BatteryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Batériové úložiská BESS</span>
                </Link>

                <Link
                  href="/elektroinstalacie-revizie"
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-slate-300 hover:text-white text-xs font-medium transition-colors min-h-[48px] tap-target-48"
                >
                  <BoltIcon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Elektroinštalácie &amp; Revízie</span>
                </Link>
              </div>
            </div>

          </div>

          {/* Hero Visual Card / Interactive Preview */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none w-full">
              
              {/* Main Card Shell */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-900">
                
                {/* Mode Selector Tabs (Modelová úspora vs. Reálna inštalácia) */}
                <div className="p-2.5 bg-slate-950 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHeroCardTab('model')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer tap-target-48 min-h-[44px] ${
                      heroCardTab === 'model'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-400 hover:text-white bg-slate-900'
                    }`}
                  >
                    <BoltIcon className="w-4 h-4 shrink-0" />
                    <span>Modelová úspora</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHeroCardTab('photo')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer tap-target-48 min-h-[44px] ${
                      heroCardTab === 'photo'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-400 hover:text-white bg-slate-900'
                    }`}
                  >
                    <SunIcon className="w-4 h-4 shrink-0" />
                    <span>Reálna inštalácia</span>
                  </button>
                </div>

                {/* View 1: Interactive Model Preview Card */}
                <div className={heroCardTab === 'model' ? 'block p-6 sm:p-7 space-y-4' : 'hidden'}>
                  
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2 pb-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 font-bold shrink-0">
                        <BoltIcon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <h2 className="font-bold text-white text-base">Modelová úspora</h2>
                        <p className="text-xs text-slate-400">5,1 kWp + batéria • spotreba 5,5 MWh/rok</p>
                      </div>
                    </div>
                    <span className="bg-emerald-400/10 text-emerald-400 text-xs px-2.5 py-1 rounded-lg font-bold shrink-0">
                      0,18 €/kWh
                    </span>
                  </div>

                  {/* Inner Windows */}
                  <div className="space-y-3">
                    
                    {/* Window 1: Pôvodné ročné náklady */}
                    <div className="bg-slate-950 p-3.5 rounded-xl flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Pôvodné ročné náklady:</span>
                      <span className="text-slate-300 font-bold text-sm line-through">990 € / rok</span>
                    </div>

                    {/* Window 2: Nové náklady s fotovoltikou */}
                    <div className="bg-slate-950 p-3.5 rounded-xl flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Nové náklady s fotovoltikou:</span>
                      <span className="text-emerald-400 font-extrabold text-sm">116 € / rok</span>
                    </div>

                    {/* Window 3: Čistá ročná úspora */}
                    <div className="bg-amber-400/10 p-4 rounded-xl flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-amber-400">Odhadovaná ročná úspora</p>
                        <p className="text-2xl font-black text-amber-400 mt-0.5">874 € / rok</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-300">Návratnosť investície</p>
                        <p className="text-sm font-bold text-white">cca 8,8 roka</p>
                        <p className="text-[11px] text-slate-300 mt-0.5">bez batérie cca 5,9 roka</p>
                      </div>
                    </div>

                    {/* Window 4: Dotácie notice */}
                    <div className="bg-slate-950 p-3 rounded-xl flex items-center gap-2.5 text-xs text-slate-300">
                      <AlertCircleIcon className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Model zodpovedá predvolenej zostave v kalkulačke (investícia od <strong>7 655 €</strong> po dotácii Zelená domácnostiam <strong>1 000 €</strong>, so zvýhodnením do <strong>1 150 €</strong>).</span>
                    </div>

                  </div>

                  {/* Window 5: CTA Action Button */}
                  <a
                    href="#kalkulacka"
                    onClick={(e) => {
                      if (scrollToHashElement('kalkulacka', 'smooth')) {
                        e.preventDefault();
                        window.history.replaceState(null, '', '#kalkulacka');
                      }
                    }}
                    className="block w-full py-3.5 text-center font-bold text-sm rounded-xl text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors min-h-[48px] tap-target-48 flex items-center justify-center gap-2"
                  >
                    <span>Vypočítať presnú úsporu pre môj dom</span>
                    <svg className="w-4 h-4 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>

                </div>

                {/* View 2: Authentic 16:9 Photography Card (Always present in DOM for SSR LCP and test integrity) */}
                <div className={heroCardTab === 'photo' ? 'block' : 'hidden'}>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <SmartImage
                      src="/realizacie/hero-hala-zapad-slnka.jpg"
                      alt="Fotovoltické panely na plochej streche priemyselnej haly pri západe slnka"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      priority={true}
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-slate-950/15 pointer-events-none z-10" />

                    <div className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-slate-950/90 text-slate-200 text-xs font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Reálna inštalácia Marvol</span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 z-10 p-3.5 rounded-xl bg-slate-950/90 text-xs text-slate-300">
                      <div className="flex items-center justify-between font-semibold text-white">
                        <span>Priemyselná hala – plochá strecha</span>
                        <Link href="/realizacie" className="text-amber-400 hover:text-amber-300 font-bold">
                          Všetky realizácie →
                        </Link>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">
                        Ukážka fotovoltických panelov na plochej streche z našich realizácií na Slovensku.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-950 grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-amber-400">25 r.</p>
                      <p className="text-[11px] text-slate-300 mt-0.5">Záruka na výkon</p>
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-white">1–2 dni</p>
                      <p className="text-[11px] text-slate-300 mt-0.5">Montáž domu</p>
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-emerald-400">SIEA</p>
                      <p className="text-[11px] text-slate-300 mt-0.5">Vybavenie dotácie</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
