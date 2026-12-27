import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { RelatedServicesSection } from '@/components/RelatedServicesSection';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { SunIcon, BoltIcon, ShieldIcon, FileTextIcon, CheckIcon, PhoneIcon, MailIcon, BuildingOfficeIcon, WrenchIcon, BatteryIcon } from '@/components/icons';

export default function InstalaciaMontaz() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Montáž a inštalácia na kľúč', href: '/sluzby/instalacia-montaz' },
  ];

  const parameterCards = [
    {
      id: 'stresne-konstrukcie',
      title: 'Konštrukcie na všetky typy striech bez zatekania',
      badge: 'Nerez A2 & Al 6060 T6',
      badgeColor: 'border-amber-400/30 text-amber-300 bg-amber-400/10',
      cardBorder: 'border-amber-400/20 hover:border-amber-400/50',
      iconColor: 'text-amber-400',
      icon: WrenchIcon,
      description:
        'Robustné montážne systémy z eloxovaného hliníka a nerezovej ocele triedy A2/A4. Montujeme bezpečne na každú strešnú krytinu s plnou zárukou proti zatekaniu.',
      features: [
        'Šetrná montáž na pálenú a betónovú škridlu pomocou pevných výškovo nastaviteľných nerezových hákov',
        'Bezvŕtacie uchytenie na falcovaný plech pomocou certifikovaných hliníkových falcových svoriek',
        'Hliníkové miniraily s vulkanizovanou EPDM tesniacou vrstvou na trapézový a sendvičový plech',
        'Aerodynamické zaťažené konštrukcie na rovné strechy s veternými deflektormi bez kotvenia do fólie',
        'Prvotriedny spojovací materiál a nerezové skrutky zamedzujúce galvanickej korózii',
      ],
    },
    {
      id: 'elektromontaz-normy',
      title: 'Certifikované elektroinštalačné práce (§ 22 / § 23)',
      badge: 'Vyhláška 508/2009 Z. z.',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      cardBorder: 'border-sky-400/20 hover:border-sky-400/50',
      iconColor: 'text-sky-400',
      icon: BoltIcon,
      description:
        'Odborné zapojenie DC a AC elektrických rozvodov certifikovanými elektrotechnikmi. Dbáme na najvyššiu kvalitu spojov, bezpečnosť a protipožiarny štandard.',
      features: [
        'Vedenie DC solárnych káblov v certifikovaných chráničkách s vysokou UV stabilitou (Kopoflex / FXP)',
        'Precízne krimpovanie originálnych MC4 konektorov certifikovaným kalibrovaným náradím Stäubli',
        'Zostavenie DC a AC rozvádzačov s prepäťovými ochranami T1+T2 a selektívnymi ističmi',
        'Prepojenie hlavného domového rozvádzača a integrácia Smart Metra pre dynamické riadenie tokov',
        'Dôsledné pospájanie kovových konštrukcií a prepojenie na uzemňovaciu sústavu (STN EN 62305)',
      ],
    },
    {
      id: 'striedace-baterie-bess',
      title: 'Inštalácia hybridných striedačov a batérií (BESS)',
      badge: 'Záložné napájanie UPS',
      badgeColor: 'border-emerald-400/30 text-emerald-300 bg-emerald-400/10',
      cardBorder: 'border-emerald-400/20 hover:border-emerald-400/50',
      iconColor: 'text-emerald-400',
      icon: BatteryIcon,
      description:
        'Montáž a konfigurácia trojfázových striedačov a bezpečných LiFePO4 batériových modulov vrátane zapojenia záložného okruhu (EPS) pri výpadku siete.',
      features: [
        'Osadenie a zapojenie trojfázových hybridných striedačov',
        'Inštalácia bezpečných LiFePO4 batériových modulov s viacstupňovým BMS a balancovaním článkov',
        'Zapojenie vyhradeného havarijného okruhu (EPS / Backup) s prepnutím do 20 ms',
        'Dodržanie predpísaných bezpečnostných odstupov a odvetrania technickej miestnosti',
        'Prepojenie komunikačných zberníc CAN / RS485 a nastavenie online cloudového monitoringu',
      ],
    },
    {
      id: 'ozivenie-diagnostika',
      title: 'Oživenie, diagnostika a odovzdanie',
      badge: 'Protokol o spustení',
      badgeColor: 'border-amber-400/30 text-amber-300 bg-amber-400/10',
      cardBorder: 'border-amber-400/20 hover:border-amber-400/50',
      iconColor: 'text-amber-400',
      icon: WrenchIcon,
      description:
        'Komplexné meranie elektrických parametrov každého stringu, testovanie ochrán, spárovanie mobilnej aplikácie a detailné zaškolenie majiteľa.',
      features: [
        'Meranie napätí naprázdno (Voc) a skratových prúdov (Isc) každého solárneho stringu',
        'Meranie izolačného stavu vodičov pred pripojením k striedaču kalibrovaným prístrojom',
        'Nastavenie parametrov siete podľa požiadaviek distribučnej spoločnosti (SSD, ZSD, VSD)',
        'Spárovanie mobilnej aplikácie a zaškolenie majiteľa do bezpečnej a hospodárnej prevádzky',
        'Odovzdanie kompletnej dokumentácie, protokolu o spustení a aktivácia záručných lehôt',
      ],
    },
  ];

  const workflowSteps = [
    {
      step: '1',
      title: 'Príprava & logistika materiálu',
      description:
        'Vopred skontrolujeme kompletnosť komponentov, dopravíme certifikované panely, striedač, batérie a kotviaci materiál priamo na miesto inštalácie.',
    },
    {
      step: '2',
      title: 'Strešná montáž panelov',
      description:
        'Montážny tím osadí nerezové háky, hliníkové nosné profily a bezpečne uloží a prepojí fotovoltické moduly bez porušenia hydroizolácie strechy.',
    },
    {
      step: '3',
      title: 'Elektromontáž technológie',
      description:
        'Elektrikári nainštalujú striedač, batériové moduly, DC a AC rozvádzače s prepäťovými ochranami a zapoja Smart meter do hlavného rozvádzača.',
    },
    {
      step: '4',
      title: 'Oživenie & zaškolenie obsluhy',
      description:
        'Vykonáme revízne merania, oživíme systém, otestujeme núdzový režim EPS a zaškolíme vás do obsluhy mobilnej aplikácie na sledovanie výroby.',
    },
  ];

  const faqs = [
    {
      q: 'Koľko trvá samotná fyzická montáž na rodinnom dome?',
      a: 'Štandardnú inštaláciu pre rodinný dom (výkon 3 až 10 kWp s batériou) zvládne náš certifikovaný montážny tím za 1 až 2 pracovné dni. Prvý deň obvykle prebiehajú práce na streche a kabeláž, druhý deň montáž striedača, batérie, zapojenie rozvádzačov, oživenie a testovanie.',
    },
    {
      q: 'Hrozí pri montáži poškodenie škridly alebo zatekanie strechy?',
      a: 'Rozhodne nie. Na pálenú aj betónovú škridlu používame pevné nerezové háky s presným nastavením výšky. Každú škridlu, pod ktorou vedie hák, jemne a presne zabrusujeme diamantovým kotúčom, aby dokonale doľahla a nevzniklo bodové pnutie ani škára pre vniknutie vody.',
    },
    {
      q: 'Kam je najlepšie umiestniť striedač a batérie?',
      a: 'Ideálnym miestom je technická miestnosť, garáž, kotolňa alebo suchá vetraná pivnica. Tieto priestory poskytujú stabilnú teplotu (odporúčané rozmedzie 10 až 25 °C), ktorá maximalizuje životnosť LiFePO4 batériových článkov a zabraňuje ich predčasnej degradácii.',
    },
    {
      q: 'Aké kvalifikácie majú vaši montéri?',
      a: 'Všetci členovia nášho elektro tímu majú platné elektrotechnické osvedčenia podľa vyhlášky MPSVR SR č. 508/2009 Z. z. (§ 21, § 22 samostatný elektrotechnik a § 23 elektrotechnik na riadenie činnosti). Zároveň disponujú certifikátmi pre práce vo výškach a výrobnými školeniami pre striedače a batérie.',
    },
    {
      q: 'Čo sa stane, ak počas montáže začne pršať?',
      a: 'Bezpečnosť našich technikov i nehnuteľnosti klienta je prvoradá. V prípade silného dažďa práce na streche dočasne prerušíme a venujeme sa elektroinštalačným prácam v interiéri. Strecha je počas celej realizácie plne chránená proti zatekaniu.',
    },
  ];

  const jsonLdSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Domov',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Montáž a inštalácia na kľúč',
          item: `${SITE_URL}/sluzby/instalacia-montaz`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/sluzby/instalacia-montaz#service`,
      name: 'Montáž a inštalácia fotovoltiky',
      serviceType: 'Inštalácia fotovoltických panelov, meničov a batérií',
      description:
        'Odborná montáž fotovoltiky, hybridných striedačov a batérií certifikovanými elektrikármi (§ 22, § 23). Hliníkové konštrukcie, čisté elektropráce a záruka.',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Slovakia',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <Layout
      title="Montáž a inštalácia fotovoltiky na kľúč | Marvol s. r. o."
      description="Odborná montáž fotovoltiky, hybridných striedačov a batérií certifikovanými elektrikármi (§ 22, § 23). Hliníkové konštrukcie, čisté elektropráce a záruka."
      canonicalPath="/sluzby/instalacia-montaz"
      schema={jsonLdSchema}
      isSubpage={true}
    >
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1">
        <ol className="flex items-center space-x-2 text-xs text-slate-300">
          {breadcrumbs.map((item, index) => (
            <li key={item.href} className="flex items-center space-x-2">
              {index > 0 && <span aria-hidden="true" className="text-slate-400">/</span>}
              {index === breadcrumbs.length - 1 ? (
                <span aria-current="page" className="text-slate-200 font-semibold">{item.name}</span>
              ) : (
                <Link href={item.href} className="inline-flex items-center min-h-[44px] py-1 hover:text-white transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-20 ">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              {/* Badge Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold tracking-wide">
                <WrenchIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Certifikovaní elektrikári § 22 a § 23</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Profesionálna montáž fotovoltiky <br className="hidden sm:block" />
                a elektroinštalácia na kľúč
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Montáž fotovoltických panelov, hybridných striedačov a batériových úložísk bez kompromisov. Používame nerezové a hliníkové komponenty, <strong className="text-white">zachovávame záruku na vašu strechu</strong> a garantujeme bezchybné zapojenie elektroinštalácie.
              </p>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">1 – 2 dni</div>
                  <div className="text-slate-400 text-xs mt-0.5">Doba montáže rodinného domu</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">100 %</div>
                  <div className="text-slate-300 text-xs mt-0.5">Certifikované náradie Stäubli</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">IP65 / 66</div>
                  <div className="text-slate-400 text-xs mt-0.5">Odolnosť rozvádzačov</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">10 rokov</div>
                  <div className="text-slate-400 text-xs mt-0.5">Záruka na montážne práce</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  Dopyt na montáž fotovoltiky
                </a>
                <a
                  href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Technické konzultácie:</span>
                  <span className="whitespace-nowrap">{COMPANY_DETAILS.contact.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Feature Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-amber-400/25 bg-slate-900/90 backdrop-blur-xl">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/detail-montaz-plechova-strecha.jpg"
                    alt="Detail uchytenia fotovoltických panelov na plechovej streche"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-amber-400/40 text-amber-300 font-semibold text-xs flex items-center gap-1.5">
                    <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Odborná montáž FVE</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-amber-400/40 text-amber-300 font-bold text-xs rounded-full">
                    1–2 Dni Na Kľúč
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Certifikovaní montážnici &amp; horolezci</span>
                      <span className="text-amber-400 font-bold">100 % Tesnosť</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Precízne kotvenie bez poškodenia strešnej krytiny s EPDM tesnením a zárukou 5 rokov.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900/90  text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 inline" />
                    <span>Originálne MC4 konektory</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 inline" />
                    <span>Prepäťové ochrany T1+T2</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 inline" />
                    <span>Meranie Voc &amp; Isc pred zapnutím</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-amber-400 shrink-0 inline" />
                    <span>Čisté pracovisko bez odpadu</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Parameter Cards Section */}
      <section id="parametre" className="py-20 bg-slate-950 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-300 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
              <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Technologické postupy</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Montážne a elektroinštalačné práce podľa STN
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Detailný prehľad našich inštalačných postupov, ktoré zaručujú bezporuchovú prevádzku fotovoltiky počas desiatok rokov.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {parameterCards.map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.id}
                  className={`bg-slate-900/60 border ${card.cardBorder} rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5 ${card.badgeColor}`}>
                        <CardIcon className={`w-3.5 h-3.5 ${card.iconColor} shrink-0`} />
                        <span>{card.badge}</span>
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white tracking-tight mb-2">
                      {card.title}
                    </h3>

                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                      {card.description}
                    </p>

                    <div className="space-y-2.5 mb-8 pt-4">
                      <div className="text-[11px] font-semibold text-slate-400 mb-1">
                        Kľúčové technické parametre:
                      </div>
                      {card.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckIcon className={`w-4 h-4 ${card.iconColor} shrink-0`} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <a
                      href="#dopyt"
                      className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-center inline-flex items-center justify-center text-sm transition-colors cursor-pointer"
                    >
                      Dopytovať montáž
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4-Step Process Roadmap */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-300 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
              <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Priebeh realizácie</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ako prebieha inštalácia fotovoltiky krok za krokom
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Rýchla, čistá a organizovaná montáž bez narušenia vášho rodinného komfortu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div key={step.step} className="bg-slate-950/60 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 relative">
                <div className="text-4xl font-black text-white mb-2">{step.step}</div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-amber-400/10 border border-amber-400/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-amber-300 font-bold text-base sm:text-lg">
                10-ročná záruka na montážne a konštrukčné práce
              </div>
              <div className="text-slate-300 text-xs sm:text-sm">
                Za našou prácou si 100 % stojíme. Na strešné uchytenie, konštrukciu a káblové trasy poskytujeme garanciu stability a tesnosti.
              </div>
            </div>
            <a
              href="#dopyt"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Objednať montáž na kľúč
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-amber-300 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
              <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko o montáži a inštalácii fotovoltiky
            </h2>
            <p className="text-slate-400 text-sm">
              Zaujíma vás technický detail montáže alebo organizácia prác? Radi vám všetko objasníme.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 hover:border-amber-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`montaz-faq-btn-${idx}`}
                    aria-controls={`montaz-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-amber-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`text-xl text-amber-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    id={`montaz-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`montaz-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className={`${isOpen ? 'block' : 'hidden'} px-5 pb-5 text-slate-300 text-sm leading-relaxed pt-3`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Form Consultation Section */}
      <section id="dopyt" className="py-20 bg-slate-900 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-amber-300 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
                <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Montáž na kľúč</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Objednajte si profesionálnu montáž na kľúč
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Certifikovaní technici Marvol s. r. o. zabezpečia bezpečnú a rýchlu inštaláciu vašej fotovoltickej elektrárne. Zanecháme čistú prácu, revíznu správu a spoľahlivo zapojený systém.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold shrink-0">
                    <PhoneIcon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Priamy kontakt na dispečing montáží</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[48px] py-2 text-white font-bold hover:text-amber-400 transition-colors whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold shrink-0">
                    <MailIcon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">E-mail pre technické konzultácie</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] min-h-[48px] py-2 text-white font-bold hover:text-amber-400 transition-colors">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold shrink-0">
                    <BuildingOfficeIcon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Sídlo spoločnosti</div>
                    <span className="text-white font-medium">{COMPANY_DETAILS.seat.fullAddress}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="font-semibold text-slate-300">Bezpečnostný záväzok Marvol:</div>
                <div>Montáže realizujeme výlučne vlastnými certifikovanými pracovníkmi s osvedčením podľa vyhlášky 508/2009 Z. z. a poistením zodpovednosti za škodu.</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="fotovoltika-dom"
                source="page_sluzby_instalacia_montaz"
                title="Objednajte si profesionálnu montáž na kľúč"
                subtitle="Certifikovaní technici Marvol s. r. o. zabezpečia bezpečnú a rýchlu inštaláciu vašej fotovoltickej elektrárne."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>

      <RelatedServicesSection
        items={[
          {
            href: '/sluzby/navrh-projektu',
            badge: 'Inžiniering & PV*SOL',
            title: 'Návrh projektu fotovoltiky',
            description: 'Jednopólové schémy zapojenia, podklady pre distribúciu a možnosť 3D simulácie zatienenia strechy.',
          },
          {
            href: '/sluzby/protipoziarna-ochrana-bezpecne-napatie',
            badge: 'STN 92 0203',
            title: 'Protipožiarna ochrana & Rapid Shutdown',
            description: 'Zníženie jednosmerného napätia na streche, AFDD ochrana proti oblúku a hasičské odpojovače.',
          },
          {
            href: '/fotovoltika-pre-domacnosti',
            badge: 'Dotácia SIEA',
            title: 'Fotovoltika pre rodinné domy',
            description: 'Kompletné fotovoltické zostavy s hybridným striedačom, revíziou OPOS a pomocou s dotáciou SIEA.',
          },
        ]}
      />
    </Layout>
  );
}
