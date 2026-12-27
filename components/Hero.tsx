import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { scrollToHashElement } from '@/lib/scroll';
import { calculateSolarEstimate } from '@/lib/calculator';
import {
  SunIcon,
  ShieldIcon,
  WrenchIcon,
  CurrencyEuroIcon,
  HomeIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  BoltIcon,
} from '@/components/icons';

// Modelová domácnosť 3,5 MWh bez batérie – rovnaký zdroj ako ModelSubsidySection
const HERO_MODEL = calculateSolarEstimate({
  propertyType: 'home',
  annualMwh: 3.5,
  hasBattery: false,
  hasEV: false,
});
const HERO_NET_PRICE = Math.round(HERO_MODEL.netPrice).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const HERO_PAYBACK = HERO_MODEL.paybackYears.replace('.', ',');

export const Hero: React.FC = () => {
  const photoWrapRef = useRef<HTMLDivElement>(null);

  // Subtle scroll-linked zoom on the hero photograph (respects prefers-reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = photoWrapRef.current;
        if (!el) return;
        const progress = Math.min(Math.max(window.scrollY / 600, 0), 1);
        const scale = 1 + progress * 0.06;
        const translateY = progress * -12;
        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="fotovoltika"
      className="relative pt-28 pb-10 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20 bg-slate-950 overflow-hidden text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          {/* Left Column: Main Copy, Primary CTA & Single-Row Trust Line */}
          <div className="contents lg:block lg:col-span-7 lg:space-y-6 text-left">
            {/* Eyebrow Pill #1 (1 of max 3 on homepage) */}
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-amber-400 text-sm font-semibold">
              <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Fotovoltika, batérie BESS a elektroinštalácie po celom Slovensku</span>
            </div>

            {/* Main Headline (max 2 lines) */}
            <h1 className="order-1 lg:order-none text-[1.75rem] sm:text-5xl xl:text-[54px] font-black tracking-tight leading-[1.08] text-white">
              Fotovoltické elektrárne pre domy aj firmy
            </h1>

            {/* Shortened Customer-Benefit-First Perex */}
            <p className="order-6 lg:order-none text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
              <span className="sm:hidden">Vlastná výroba zo strechy a záloha v batérii. Montáž vlastnými ľuďmi, revízia aj dotácia SIEA.</span>
              <span className="hidden sm:inline">Znížte účty za elektrinu vlastnou výrobou zo strechy a zálohou v batérii. Navrhneme, namontujeme vlastnými ľuďmi a pripojíme systém vrátane revízie OPOS aj pomoci s vybavením dotácie SIEA.</span>
            </p>

            {/* Primary CTA (#1 of 4 homepage calculator/inquiry CTAs) + Realizácie link */}
            <div className="order-3 lg:order-none flex flex-col sm:flex-row items-stretch sm:items-center gap-1 sm:gap-3.5 pt-1">
              <a
                href="#kalkulacka"
                onClick={(e) => {
                  if (scrollToHashElement('kalkulacka', 'smooth')) {
                    e.preventDefault();
                    window.history.replaceState(null, '', '#kalkulacka');
                  }
                }}
                className="px-7 py-3.5 sm:py-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors text-center flex items-center justify-center gap-2 min-h-[48px] tap-target-48 group active:scale-[0.98]"
              >
                <span>Nezáväzná kalkulácia úspor</span>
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

              <Link
                href="/realizacie"
                className="px-2 sm:px-7 py-2 sm:py-4 sm:rounded-xl font-semibold text-amber-400 underline underline-offset-4 sm:no-underline sm:text-slate-200 sm:bg-slate-900 hover:text-amber-300 sm:hover:bg-slate-800 sm:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors text-center flex items-center justify-center gap-2 min-h-[48px] tap-target-48"
              >
                <span>Naše realizácie</span>
              </Link>
            </div>

            {/* Single-Row Trust Strip under Buttons (replaces 3 boxed trust cards) */}
            <ul className="order-4 lg:order-none flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 pt-1 text-xs sm:text-sm text-slate-200">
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
                <span>Vlastní montážnici (§ 24)</span>
              </li>
            </ul>

            {/* Quick Subpage Navigation Links (farebný systém podľa služieb) */}
            <div className="order-5 lg:order-none pt-1 flex flex-wrap items-center gap-2">
              <Link
                href="/fotovoltika-pre-domacnosti"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-amber-400/20 hover:border-amber-400/50 hover:bg-slate-800 text-slate-200 hover:text-amber-300 text-sm font-medium transition-colors min-h-[44px]"
              >
                <HomeIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Rodinné domy</span>
              </Link>

              <Link
                href="/fotovoltika-pre-firmy"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-orange-400/20 hover:border-orange-400/50 hover:bg-slate-800 text-slate-200 hover:text-orange-300 text-sm font-medium transition-colors min-h-[44px]"
              >
                <BuildingOfficeIcon className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Firmy &amp; priemysel</span>
              </Link>

              <Link
                href="/bateriove-uloziska-bess"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-emerald-400/20 hover:border-emerald-400/50 hover:bg-slate-800 text-slate-200 hover:text-emerald-300 text-sm font-medium transition-colors min-h-[44px]"
              >
                <BatteryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Batériové úložiská BESS</span>
              </Link>

              <Link
                href="/elektroinstalacie-revizie"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-sky-400/20 hover:border-sky-400/50 hover:bg-slate-800 text-slate-200 hover:text-sky-300 text-sm font-medium transition-colors min-h-[44px]"
              >
                <BoltIcon className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Elektroinštalácie &amp; Revízie</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Real Installation Photograph directly visible on initial load */}
          <div className="order-2 lg:order-none lg:col-span-5">
            <figure className="relative rounded-2xl overflow-hidden bg-slate-900">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.2] w-full overflow-hidden bg-slate-900">
                <div
                  ref={photoWrapRef}
                  className="absolute inset-0 will-change-transform motion-reduce:transform-none"
                >
                  <SmartImage
                    src="/realizacie/realizacia-dom-zapad-slnka.jpg"
                    alt="Rodinný dom s fotovoltickými panelmi na škridlovej streche v svetle zapadajúceho slnka"
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    priority={true}
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/10 pointer-events-none z-10" />
                <div className="absolute inset-x-0 bottom-0 z-20 p-3 sm:p-4 space-y-1.5" data-ui="hero-model-chips">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-950/90 text-amber-400 text-sm font-bold tabular-nums">
                      {HERO_NET_PRICE} € po dotácii
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-950/90 text-white text-sm font-bold tabular-nums">
                      návratnosť cca {HERO_PAYBACK} roka
                    </span>
                  </div>
                  <p className="text-xs text-slate-200">Model priemernej domácnosti s rezervou 3,5 MWh, bez batérie.</p>
                </div>
              </div>

              <figcaption className="hidden sm:flex p-4 sm:p-5 bg-slate-900 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <div>
                  <span className="block font-bold text-white">Rodinný dom – škridlová strecha</span>
                  <span className="text-xs text-slate-400">Reálna inštalácia spoločnosti Marvol</span>
                </div>
                <Link
                  href="/realizacie"
                  className="text-amber-400 hover:text-amber-300 font-bold shrink-0 transition-colors inline-flex items-center min-h-[44px]"
                >
                  Všetky realizácie →
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
