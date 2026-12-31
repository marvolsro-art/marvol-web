import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  SunIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  BoltIcon,
  ShieldIcon,
} from '@/components/icons';
import { SERVICE_COLOR_STYLES, type ServiceColor } from '@/lib/serviceColors';

interface ServiceItem {
  id: string;
  color: ServiceColor;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  subpage: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export const ServicesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('fotovoltika-dom');

  const services: ServiceItem[] = [
    {
      id: 'fotovoltika-dom',
      color: 'amber',
      icon: SunIcon,
      title: 'Fotovoltika pre rodinné domy',
      subtitle: 'Výroba vlastnej elektriny zo strechy s pomocou s vybavením dotácie SIEA',
      description:
        'Zabezpečíme celý postup od bezplatnej obhliadky a výpočtu návratnosti, cez projektovú dokumentáciu a pripojenie až po montáž a uvedenie systému do prevádzky.',
      subpage: '/fotovoltika-pre-domacnosti',
      image: '/realizacie/realizacia-dom-zapad-slnka.jpg',
      imageAlt: 'Fotovoltické panely na streche rodinného domu pri západe slnka',
      features: [
        'Hybridné systémy s batériovým úložiskom alebo On-Grid zapojenie',
        'Monokryštalické fotovoltické panely a trojfázové striedače',
        'Žiadosť o pripojenie do distribučnej siete (SSD, ZSD, VSD)',
        'Pomoc s vybavením dotácie SIEA a príprava revíznej správy bez poplatku',
        'Mobilná aplikácia na sledovanie výroby a spotreby v reálnom čase',
      ],
    },
    {
      id: 'fotovoltika-firma',
      color: 'orange',
      icon: BuildingOfficeIcon,
      title: 'Fotovoltika pre firmy & priemysel',
      subtitle: 'Zníženie energetických nákladov pre haly, areály a administratívu',
      description:
        'Znižujte prevádzkové náklady haly alebo kancelárií a obmedzte vplyv výkyvov cien elektriny pomocou vlastného lokálneho zdroja.',
      subpage: '/fotovoltika-pre-firmy',
      image: '/realizacie/realizacia-hala-dron-1.jpg',
      imageAlt: 'Letecký záber fotovoltickej elektrárne na streche priemyselnej haly',
      features: [
        'Lokálne fotovoltické zdroje od 10 kWp do 500+ kWp',
        'Vyrovnávanie odberových špičiek (Peak shaving)',
        'Energetický audit a 3D PVSOL analýza oslnenia strechy',
        'Priemyselné striedače s telemetriou a SCADA integráciou',
        'Podpora pri žiadosti o dotáciu Zelená podnikom (návratnosť zvyčajne 3 až 5 rokov)',
      ],
    },
    {
      id: 'baterie',
      color: 'emerald',
      icon: BatteryIcon,
      title: 'Batériové úložiská BESS & Wallbox',
      subtitle: 'Vyššia sebestačnosť, záložné napájanie UPS a nabíjanie vozidla',
      description:
        'Ukladajte denné prebytky elektriny na večer a noc. Batériové úložiská BESS v kombinácii s wallboxom umožňujú nabíjať elektromobil priamo zo strechy.',
      subpage: '/bateriove-uloziska-bess',
      image: '/realizacie/bess-striedac.jpg',
      imageAlt: 'Hybridný striedač a batériové úložisko nainštalované v technickej miestnosti',
      features: [
        'Bezpečné LiFePO4 moduly so životnosťou nad 6 000 cyklov',
        'Škálovateľná kapacita od 5 kWh pre domy po 500+ kWh pre priemysel',
        'Trojfázový záložný výstup (UPS / EPS) pri výpadku siete',
        'Riadenie nabíjania elektromobilu zo solárnych prebytkov',
        'Ochrana pred asymetriou a prepätím v rozvodnej sieti',
      ],
    },
    {
      id: 'elektro',
      color: 'sky',
      icon: BoltIcon,
      title: 'Elektroinštalácie & Revízie OPOS',
      subtitle: 'Silnoprúdové montáže, výroba rozvádzačov a úradné revízie',
      description:
        'Vykonávame silnoprúdové aj slaboprúdové elektroinštalácie, výrobu rozvádzačov podľa projektovej dokumentácie, montáž bleskozvodov a odborné prehliadky (OPOS).',
      subpage: '/elektroinstalacie-revizie',
      image: '/realizacie/detail-rozvadzac.jpg',
      imageAlt: 'Detail zapojenia elektrického rozvádzača s istiacimi prvkami',
      features: [
        'Elektroinštalácie novostavieb a rekonštrukcií podľa noriem STN',
        'Výroba a zapojenie DC/AC fotovoltických rozvádzačov',
        'Montáž prepäťovej ochrany a bleskozvodov',
        'Odborné prehliadky a skúšky (OPOS) pre kolaudáciu a poisťovňu',
        'Inštalácia DC odpínačov Rapid Shutdown pre požiarnu bezpečnosť',
      ],
    },
  ];

  const currentService = services.find((s) => s.id === activeTab) || services[0];

  return (
    <section
      id="sluzby"
      aria-labelledby="sluzby-heading"
      className="py-14 sm:py-18 bg-slate-900 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header without eyebrow pill (Requirements 6, 7, 9) */}
        <ScrollReveal className="max-w-2xl mb-10 space-y-3 text-left">
          <h2 id="sluzby-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Čo všetko urobíme za vás
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Postaráme sa o celý postup od obhliadky a projektu po revíziu OPOS a dlhodobý dohľad nad výrobou.
          </p>
        </ScrollReveal>

        {/* Tab Navigation Buttons (left-aligned to match heading) */}
        <div
          role="tablist"
          aria-label="Kategórie služieb Marvol"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8"
        >
          {services.map((service) => {
            const TabIcon = service.icon;
            const isActive = activeTab === service.id;
            const styles = SERVICE_COLOR_STYLES[service.color];
            return (
              <button
                key={service.id}
                id={`service-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`service-panel-${service.id}`}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl border font-bold text-sm min-h-[48px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                  isActive ? styles.tabActive : styles.tabInactive
                }`}
              >
                <TabIcon className={`w-4 h-4 shrink-0 ${styles.icon}`} />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* All Service Tab Panels kept in HTML DOM (hidden via CSS when inactive) */}
        {services.map((service) => {
          const isActive = service.id === currentService.id;
          const PanelIcon = service.icon;
          const styles = SERVICE_COLOR_STYLES[service.color];
          return (
            <div
              key={service.id}
              id={`service-panel-${service.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${service.id}`}
              hidden={!isActive}
              className={`${
                isActive ? 'block animate-fade-in-panel' : 'hidden'
              } bg-slate-950 border ${styles.panelBorder} rounded-2xl p-6 sm:p-8 lg:p-10`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Info Column with plain divided list (no boxed check pills!) */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl border ${styles.iconBox} flex items-center justify-center shrink-0`}>
                        <PanelIcon className={`w-5 h-5 ${styles.icon}`} />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-white">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-slate-200 font-semibold text-base">
                      {service.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-300 text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Plain list with subtle horizontal divider lines (explicit user requirement #6) */}
                  <ul className="divide-y divide-slate-800/80 border-t border-b border-slate-800/80 text-base text-slate-200" /* taste-skill-ignore: user requested divider list */>
                    {service.features.map((feature, idx) => {
                      const isWallboxFeature = service.id === 'baterie' && feature.toLowerCase().includes('elektromobil');
                      return (
                        <li key={idx} className="py-3 flex items-start gap-3">
                          <span className={`w-1.5 h-1.5 rounded-full ${isWallboxFeature ? 'bg-teal-400' : styles.dot} shrink-0 mt-2`} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={service.subpage}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors text-sm min-h-[48px]"
                    >
                      <span>Zistiť viac o službe</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Real Photography + Technical Standards */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="bg-slate-900 p-5 rounded-xl space-y-2.5 text-sm">
                    <div className="flex items-center gap-2 font-bold text-white">
                      <ShieldIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Technické štandardy Marvol s. r. o.</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Pracujeme s overenými komponentmi so zaručeným servisom. Vybavíme pripojenie do SSD, ZSD alebo VSD, pomôžeme s vybavením dotácie SIEA bez poplatku a pripravíme východiskovú revíznu správu OPOS.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
