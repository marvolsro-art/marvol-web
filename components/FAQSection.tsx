import React, { useState } from 'react';
import { PhoneIcon } from '@/components/icons';
import { COMPANY_DETAILS } from '@/constants/company';

export interface HomepageFaqItem {
  q: string;
  a: string;
}

export const HOMEPAGE_FAQS: HomepageFaqItem[] = [
  {
    q: 'Ako dlho trvá návratnosť investície do fotovoltiky?',
    a: 'Podľa nášho modelu v kalkulačke (sadzba 0,18 €/kWh a základná dotácia Zelená domácnostiam 1 000 €) je orientačná návratnosť rodinného systému 5,1 kWp pri spotrebe 5,5 MWh/rok približne 5,9 roka bez batérie a 8,8 roka s batériovým úložiskom (investícia od 7 655 € po dotácii, odhadovaná ročná úspora 874 €). Pri vyššej spotrebe (napr. 10 kWp s batériou) sa návratnosť skracuje na cca 7,5 roka. Presný prepočet pre vašu spotrebu si môžete overiť priamo v kalkulačke na tejto stránke.',
  },
  {
    q: 'Akú výšku dotácie môžem získať pre svoj rodinný dom?',
    a: 'Z programu Zelená domácnostiam II môžete na fotovoltiku získať štátny príspevok v základnej sadzbe 500 € na 1 kW (podporovaný výkon do 2 kW, teda do 1 000 €). Pri splnení podmienok zvýhodnenia +15 % (oblasť riadenia kvality ovzdušia alebo ukončenie kúrenia tuhým palivom) je sadzba 575 €/kW, teda do 1 150 €, najviac však 50 % oprávnených výdavkov. Nízkopríjmové domácnosti v programe Zelená solidarita môžu získať podporu až do 90 % oprávnených nákladov a podnikateľské subjekty v programe Zelená podnikom až do 50 %. Spoločnosť Marvol s.r.o. ako registrovaný zhotoviteľ SIEA zabezpečí online rezerváciu prostriedkov aj administráciu.',
  },
  {
    q: 'Čo sa stane s vyrobenou elektrinou, ktorú momentálne nespotrebujem?',
    a: 'Pokiaľ máte hybridný systém s batériou, prebytky energie sa uložia do vašej batérie na večer. V prípade využitia služby Virtuálna batéria (dodávateľ elektriny) posielate prebytky do siete a neskôr si ich čerpáte späť za podmienok vášho dodávateľa.',
  },
  {
    q: 'Funguje fotovoltický systém aj v zime a počas zamračených dní?',
    a: 'Áno. Solárne fotovoltické panely vyrábajú elektrinu z denného svetla (difúzneho žiarenia), nie iba z priameho slnečného svitu. Hoci je zimný výkon nižší ako v lete, systém naďalej znižuje vaše účty za elektrinu.',
  },
  {
    q: 'Aký je rozdiel medzi On-Grid, Hybridným a Off-Grid systémom?',
    a: 'On-Grid systém vyrába elektrinu len vtedy, keď funguje verejná sieť. Hybridný systém má vlastné batériové úložisko a funguje aj ako záložný zdroj pri výpadku siete. Off-Grid je plne ostrovný systém pre objekty bez prípojky elektriny.',
  },
  {
    q: 'Vybaví Marvol s.r.o. zapojenie u distribučnej spoločnosti (SSD, ZSD, VSD)?',
    a: 'Áno. Pripravíme žiadosť o pripojenie do distribučnej sústavy, projektovú dokumentáciu, odbornú revíznu správu aj finálne odovzdanie pre distribučnú spoločnosť.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-amber-400 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
            Otázky a Odpovede
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Často kladené otázky (FAQ)
          </h2>
          <p className="text-slate-300 text-base">
            Máte otázky ohľadom fotovoltiky, dotácií alebo montáže? Tu nájdete najčastejšie odpovede.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                data-ui="faq-item"
                className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left font-bold text-base text-white flex items-center justify-between gap-4 hover:text-amber-400 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-amber-400 font-bold shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  >
                    ↓
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner at FAQ bottom */}
        <div className="mt-12 bg-slate-950 border border-amber-500/20 rounded-2xl p-6 text-center space-y-3">
          <h3 className="text-lg font-bold text-white">Nenašli ste odpoveď na vašu otázku?</h3>
          <p className="text-xs text-slate-300">Naši energetickí poradcovia vám radi bezplatne odpovedia na akúkoľvek otázku.</p>
          <a
            href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
            className="inline-flex items-center justify-center gap-2 bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-amber-300 transition-colors min-h-[44px]"
          >
            <PhoneIcon className="w-4 h-4 text-slate-950 shrink-0" />
            <span>Zavolať poradcovi: {COMPANY_DETAILS.contact.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
