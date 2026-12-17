import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { scrollToHashElement } from '@/lib/scroll';
import {
  SunIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  BoltIcon,
  CheckIcon,
  ShieldIcon,
} from '@/components/icons';

interface ServiceItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  subpage: string;
  image: string;
  imageAlt: string;
  badge?: string;
  features: string[];
}

export const ServicesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('fotovoltika-dom');

  const services: ServiceItem[] = [
    {
      id: 'fotovoltika-dom',
      icon: SunIcon,
      title: 'Fotovoltika pre rodinné domy',
      shortTitle: 'Fotovoltiku pre domy',
      subtitle: 'Výroba vlastnej elektriny zo slnka s vybavením dotácie SIEA',
      description: 'Zabezpečíme celý postup od bezplatnej obhliadky a výpočtu návratnosti, cez projektovú dokumentáciu a pripojenie až po montáž a uvedenie systému do prevádzky.',
      subpage: '/fotovoltika-pre-domacnosti',
      image: '/realizacie/realizacia-dom-zapad-slnka.jpg',
      imageAlt: 'Fotovoltické panely na streche rodinného domu pri západe slnka',
      badge: 'Zelená domácnostiam',
      features: [
        'Hybridné systémy s batériovým úložiskom',
        'On-Grid systémy pripojené do distribučnej siete',
        'Monokryštalické fotovoltické panely overených výrobcov',
        'Trojfázové hybridné striedače s plynulým riadením fáz',
        'Administratíva a pripojenie do distribučnej siete (SSD, ZSD, VSD)',
        'Mobilná aplikácia na sledovanie výroby a spotreby v reálnom čase',
      ],
    },
    {
      id: 'fotovoltika-firma',
      icon: BuildingOfficeIcon,
      title: 'Fotovoltika pre firmy & priemysel',
      shortTitle: 'Fotovoltiku pre firmy',
      subtitle: 'Zníženie energetických nákladov pre haly, areály a administratívu',
      description: 'Znižujte fixné náklady vašej prevádzky a chráňte podnikanie pred výkyvmi trhových cien elektriny pomocou vlastného lokálneho zdroja.',
      subpage: '/fotovoltika-pre-firmy',
      image: '/realizacie/realizacia-hala-dron-1.jpg',
      imageAlt: 'Letecký záber fotovoltickej elektrárne na streche priemyselnej haly',
      badge: 'Zelená podnikom',
      features: [
        'Lokálne fotovoltické zdroje od 10 kWp do 500+ kWp',
        'Vyrovnávanie odberových špičiek (Peak shaving)',
        'Energetický audit a možnosť 3D PVSOL analýzy oslnenia',
        'Priemyselné striedače s telemetriou a SCADA integráciou',
        'Podpora pri žiadosti o dotáciu Zelená podnikom',
        'Orientačná návratnosť firemných inštalácií s dotáciou zvyčajne 3 až 5 rokov',
      ],
    },
    {
      id: 'baterie',
      icon: BatteryIcon,
      title: 'Batériové úložiská BESS & Wallbox',
      shortTitle: 'Batériové úložiská',
      subtitle: 'Vyššia sebestačnosť, záložné napájanie UPS a nabíjanie vozidla zo slnka',
      description: 'Ukladajte vyrobené prebytky energie na večer a noc. Batériové úložiská BESS v kombinácii s wallboxmi umožňujú nabíjať elektromobil vlastnou elektrinou zo strechy.',
      subpage: '/bateriove-uloziska-bess',
      image: '/realizacie/bess-striedac.jpg',
      imageAlt: 'Hybridný striedač a batériové úložisko nainštalované v technickej miestnosti',
      badge: 'LiFePO4 Technológia',
      features: [
        'Bezpečné LiFePO4 moduly so životnosťou nad 6 000 cyklov',
        'Kapacita škálovateľná od 5 kWh (domy) po 120+ kWh (priemysel)',
        'Trojfázový záložný výstup (UPS / EPS) pri výpadku siete',
        'Inteligentné riadenie nabíjania elektromobilu zo solárnych prebytkov',
        'Ochrana pred asymetriou a prepätím rozvodnej siete',
        'Prehľad tokov energie v mobilnej aplikácii',
      ],
    },
    {
      id: 'elektro',
      icon: BoltIcon,
      title: 'Elektroinštalácie & Revízie OPOS',
      shortTitle: 'Elektroinštalácie',
      subtitle: 'Silnoprúdové montáže, výroba rozvádzačov a revízne správy',
      description: 'Vykonávame silnoprúdové a slaboprúdové elektroinštalácie, výrobu rozvádzačov na mieru, montáž bleskozvodov a odborné prehliadky (OPOS) pre rodinné domy aj priemyselné objekty.',
      subpage: '/elektroinstalacie-revizie',
      image: '/realizacie/detail-rozvadzac.jpg',
      imageAlt: 'Detail zapojenia elektrického rozvádzača s istiacimi prvkami',
      badge: 'Odborná spôsobilosť § 24',
      features: [
        'Elektroinštalácie novostavieb a rekonštrukcií podľa noriem STN',
        'Výroba a zapojenie DC/AC fotovoltických rozvádzačov',
        'Montáž prepäťovej ochrany a bleskozvodov',
        'Odborné prehliadky a skúšky (OPOS) pre kolaudáciu a poisťovňu',
        'Inštalácia DC odpínačov Rapid Shutdown pre požiarnu bezpečnosť',
        'Záručný a pozáručný servis elektroinštalácií',
      ],
    },
  ];

  const currentService = services.find((s) => s.id === activeTab) || services[0];
  const CurrentIcon = currentService.icon;

  return (
    <section id="sluzby" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-semibold text-amber-400 px-3 py-1 rounded-full bg-amber-400/10">
            Rozsah našich služieb
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Naše fotovoltické a energetické služby
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Postaráme sa o celú realizáciu od návrhu až po revíziu a dlhodobý monitoring.
          </p>
        </div>

        {/* Tab Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {services.map((service) => {
            const TabIcon = service.icon;
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm min-h-[44px] min-h-[48px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <TabIcon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Service Showcase Card */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center shrink-0">
                  <CurrentIcon className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  {currentService.badge && (
                    <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-md inline-block mb-1">
                      {currentService.badge}
                    </span>
                  )}
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {currentService.title}
                  </h3>
                </div>
              </div>

              <p className="text-amber-400 font-semibold text-lg">
                {currentService.subtitle}
              </p>

              <p className="text-slate-300 text-base leading-relaxed">
                {currentService.description}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400">
                  Hlavné vlastnosti a výhody:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-slate-950/70 p-3 rounded-xl text-xs sm:text-sm text-slate-200">
                      <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link
                  href={currentService.subpage}
                  className="px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors text-center text-sm min-h-[44px] min-h-[48px] flex items-center justify-center cursor-pointer"
                >
                  Zistiť viac o službe →
                </Link>
                <a
                  href="#kalkulacka"
                  onClick={(e) => {
                    if (scrollToHashElement('kalkulacka', 'smooth')) {
                      e.preventDefault();
                      window.history.replaceState(null, '', '#kalkulacka');
                    }
                  }}
                  className="px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors text-center text-sm min-h-[44px] min-h-[48px] flex items-center justify-center cursor-pointer"
                >
                  Nezáväzná kalkulácia
                </a>
              </div>
            </div>

            {/* Right Graphic Panel with Authentic 16:9 Photography */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                <SmartImage
                  src={currentService.image}
                  alt={currentService.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 z-10 p-3 bg-slate-950/90 rounded-xl text-xs text-slate-200 flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">{currentService.title}</span>
                  <span className="text-emerald-400 font-bold shrink-0">Projekt, montáž, revízia</span>
                </div>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold text-white">
                  <ShieldIcon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Technické štandardy Marvol s.r.o.</span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <p><strong className="text-white">Overené komponenty:</strong> Pracujeme s panelmi, striedačmi a batériami etablovaných výrobcov so zaručeným servisom.</p>
                  <p><strong className="text-white">Distribúcia &amp; Dotácie:</strong> Žiadosti pre SSD, ZSD, VSD aj administratívu SIEA vybavíme za vás bez poplatku.</p>
                  <p><strong className="text-white">Odborná revízia:</strong> Vystavenie východiskovej revíznej správy OPOS pre pripojenie do siete a kolaudáciu.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
