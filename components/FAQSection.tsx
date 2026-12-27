import React, { useState } from 'react';
import { COMPANY_DETAILS } from '@/constants/company';
import { ScrollReveal } from '@/components/ScrollReveal';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

export interface HomepageFaqItem {
  q: string;
  a: string;
}

export const HOMEPAGE_FAQS: HomepageFaqItem[] = [
  {
    q: 'Ako dlho trvá návratnosť investície do fotovoltiky?',
    a: 'Pri modelovej zostave priemernej slovenskej domácnosti (priemer cca 3,3 MWh/rok, model počítame s rezervou 3,5 MWh/rok, výkon 3,3 kWp, sadzba 0,18 €/kWh, dotácia 1 000 €) je návratnosť cca 5,2 roka (investícia po dotácii 2 465 €, úspora 475 €/rok). Batéria je voliteľný doplnok pre zálohu pri výpadku a večernú spotrebu: s ňou je investícia po dotácii 5 765 €, úspora 562 €/rok a návratnosť cca 10,3 roka. Presné čísla si overíte v kalkulačke vyššie.',
  },
  {
    q: 'Akú výšku dotácie môžem získať pre svoj rodinný dom?',
    a: 'Z programu Zelená domácnostiam získate 500 €/kW do 2 kW (max. 1 000 €), so zvýhodnením +15 % (ORKO alebo ukončenie tuhého paliva) 575 €/kW (max. 1 150 €), najviac 50 % nákladov. Zelená solidarita pokrýva do 90 % a Zelená podnikom do 50 %. Marvol vám pomôže s vybavením dotácie; registráciu a rezerváciu prostriedkov podáva domácnosť v systéme SIEA.',
  },
  {
    q: 'Čo sa stane s vyrobenou elektrinou, ktorú hneď nespotrebujem?',
    a: 'Pri hybridnom systéme sa prebytky uložia do batérie na večer a noc. Bez batérie alebo po jej nabití putujú do virtuálnej batérie vášho dodávateľa elektriny.',
  },
  {
    q: 'Funguje fotovoltický systém aj v zime a počas zamračených dní?',
    a: 'Áno. Panely vyrábajú elektrinu aj z denného rozptýleného svetla. Zimný výkon je nižší než v lete, no elektráreň stále pokrýva časť dennej spotreby.',
  },
  {
    q: 'Aký je rozdiel medzi On-Grid, Hybridným a Off-Grid systémom?',
    a: 'On-Grid funguje len pri zapojenej verejnej sieti. Hybridný systém ukladá energiu do batérie a zálohuje dom pri výpadku. Off-Grid je ostrovný systém pre objekty bez prípojky.',
  },
  {
    q: 'Vybaví Marvol s. r. o. zapojenie u distribučnej spoločnosti (SSD, ZSD, VSD)?',
    a: 'Áno. Zabezpečíme žiadosť o pripojenie, projektovú dokumentáciu, revíznu správu § 24 aj finálne odovzdanie distribútorovi.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-14 sm:py-16 bg-slate-950 text-white relative scroll-mt-32"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (no eyebrow pill; alternates with left-aligned WhyUs & PartnerLogos) */}
        <ScrollReveal className="text-center mb-10 space-y-3">
          <h2 id="faq-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Často kladené otázky
          </h2>
          <p className="text-slate-300 text-base">
            Krátke odpovede k návratnosti, dotáciám SIEA, montáži a pripojeniu do siete.
          </p>
        </ScrollReveal>

        {/* Accordion List */}
        <div className="space-y-2.5">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} data-ui="faq-item" className="bg-slate-900 rounded-xl px-5 sm:px-6">
                <button
                  type="button"
                  id={`homepage-faq-btn-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`homepage-faq-panel-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-4 sm:py-5 text-left font-bold text-base text-white flex items-center justify-between gap-4 hover:text-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors cursor-pointer min-h-[48px]"
                >
                  <span>{highlightZelenaDomacnostiam(faq.q)}</span>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-amber-400 text-sm font-bold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    ↓
                  </span>
                </button>

                <div
                  id={`homepage-faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`homepage-faq-btn-${idx}`}
                  hidden={!isOpen}
                  className={`${isOpen ? 'block' : 'hidden'} pb-5 pr-10 text-sm sm:text-base text-slate-300 leading-relaxed`}
                >
                  {highlightZelenaDomacnostiam(faq.a)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Single-line phone prompt at FAQ bottom (Requirements 3 & 10) */}
        <p className="mt-8 text-center text-sm text-slate-300">
          Máte inú otázku? Zavolajte nám na{' '}
          <a
            href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
            className="font-bold text-amber-400 hover:text-amber-300 underline underline-offset-4 transition-colors"
          >
            {COMPANY_DETAILS.contact.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
};
