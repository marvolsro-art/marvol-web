import React from 'react';
import { SmartImage } from '@/components/SmartImage';
import { scrollToHashElement } from '@/lib/scroll';
import { CurrencyEuroIcon, ShieldIcon, WrenchIcon } from '@/components/icons';

export const Hero: React.FC = () => {
  return (
    <section
      id="fotovoltika"
      className="relative isolate overflow-hidden bg-slate-950 text-white min-h-[100svh] flex items-end sm:items-center pt-32 pb-10 sm:pt-44 sm:pb-20"
    >
      {/* Celoplošná reálna fotka realizácie + tmavý prechod pre čitateľnosť */}
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src="/realizacie/realizacia-dom-zapad-slnka.jpg"
          alt="Rodinný dom s fotovoltickými panelmi na škridlovej streche v svetle zapadajúceho slnka"
          sizes="100vw"
          priority={true}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30 sm:bg-gradient-to-r sm:from-slate-950/90 sm:via-slate-950/60 sm:to-slate-950/10" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5 sm:space-y-6">
          <h1 className="text-[2rem] sm:text-5xl xl:text-[56px] font-black tracking-tight leading-[1.08] text-white">
            Využite dotáciu <span className="text-emerald-400">Zelená domácnostiam</span> naplno. Pomôžeme vám s vybavením.
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            Fotovoltika pre rodinné domy aj firmy na kľúč: návrh, montáž vlastnými ľuďmi, revízia aj pomoc s dotáciou SIEA.
          </p>

          <div className="pt-1">
            <a
              href="#kalkulacka"
              onClick={(e) => {
                if (scrollToHashElement('kalkulacka', 'smooth')) {
                  e.preventDefault();
                  window.history.replaceState(null, '', '#kalkulacka');
                }
              }}
              className="px-7 py-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors text-center flex sm:inline-flex items-center justify-center gap-2 min-h-[48px] tap-target-48 group active:scale-[0.98]"
            >
              <span className="whitespace-nowrap">Nezáväzná kalkulácia úspor</span>
              <svg
                className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          <ul className="hidden sm:flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-200">
            <li className="inline-flex items-center gap-1.5">
              <CurrencyEuroIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Dotácia do 1 000 € / 1 150 €</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <ShieldIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Záruka 25 rokov</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <WrenchIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Inštalácie na základe oprávnenia (§ 24)</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
