import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { Check, BuildingColumns, CurrencyEuro, Bolt, BuildingOffice, Phone, Mail, ClipboardIcon as Clipboard, ChevronDown, Battery, FileText } from '@/components/icons';

export default function FotovoltikaPreFirmy() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Fotovoltika pre firmy a priemysel', href: '/fotovoltika-pre-firmy' },
  ];

  const caseStudies = [
    {
      category: 'Priemyselná hala',
      image: '/realizacie/realizacia-hala-dron-1.jpg',
      alt: 'Letecký záber fotovoltických panelov na plochej streche priemyselnej haly',
    },
    {
      category: 'Priemyselná hala',
      image: '/realizacie/firma-panorama-strechy.jpg',
      alt: 'Panoramatický pohľad na strešnú fotovoltickú elektráreň firemného areálu',
    },
    {
      category: 'Firemný objekt',
      image: '/realizacie/firma-biela-budova.jpg',
      alt: 'Fotovoltické panely osadené na streche bielej firemnej budovy',
    },
  ];

  const faqs = [
    {
      q: 'Čo je to Lokálny zdroj podľa zákona č. 309/2009 Z. z. a aké má výhody?',
      a: 'Lokálny zdroj je zariadenie na výrobu elektriny z obnoviteľných zdrojov (OZE) s výkonom do 500 kWp, ktoré slúži primárne na priame krytie vlastnej spotreby podniku v danom odbernom mieste. Medzi hlavné výhody patrí zjednodušený proces pripojenia do distribučnej sústavy, okamžité zníženie nákupu drahej silovej elektriny zo siete a ochrana firmy pred výkyvmi trhových cien energií.',
    },
    {
      q: 'Aké dotácie môžu firmy čerpať z programu Zelená podnikom?',
      a: 'Schéma Zelená podnikom (administrovaná SIEA / Ministerstvom hospodárstva SR) poskytuje podnikom nenávratný finančný príspevok (NFP) vo výške 35 % až 50 % oprávnených nákladov na inštaláciu fotovoltiky a priemyselných batériových úložísk. Nevyhnutnou podmienkou je vypracovanie energetického auditu akreditovaným audítorom. Marvol s. r. o. zabezpečuje energetický audit aj kompletnú žiadosť o dotáciu.',
    },
    {
      q: 'Ako fotovoltika chráni firmu pred pokutami za prekročenie rezervovanej kapacity (RK)?',
      a: 'Kombinácia priemyselnej fotovoltiky a batériového úložiska BESS umožňuje inteligentný "peak-shaving". V momente, keď podnik spúšťa energeticky náročné stroje alebo pece, riadiaci systém okamžite dodá energiu z batérie a solárnych panelov, vďaka čomu odber zo siete neprekročí dohodnutú rezervovanú kapacitu. Tým sa vyhnete drahým sankčným poplatkom distribučnej sústavy.',
    },
    {
      q: 'Poškodí montáž fotovoltiky hydroizoláciu plochej strechy výrobnej haly?',
      a: 'Nie. Na plochých priemyselných strechách s fóliou (PVC, TPO) alebo asfaltovými pásmi používame aerodynamické balastné konštrukcie, ktoré sa nekotvia do nosnej konštrukcie strechy skrz hydroizoláciu. Panely sú zaťažené betónovými závažiami presne podľa statického a veterného výpočtu (Eurokód 1). Pred každou inštaláciou vypracujeme nezávislý statický posudok únosnosti strechy.',
    },
    {
      q: 'Aké sú daňové a odpisové výhody fotovoltiky pre podnikateľov?',
      a: 'Fotovoltické elektrárne patria do zvýhodnených odpisových skupín s možnosťou zrýchleného odpisovania technológií OZE. Navyše, investícia do vlastného zdroja energie priamo znižuje daňový základ a zvyšuje hodnotu nehnuteľnosti bez zvýšenia prevádzkových rizík.',
    },
    {
      q: 'Ako funguje monitoring a záručný servis komerčnej elektrárne?',
      a: 'Každú inštaláciu pripájame na centrálny monitoring s rozhraním SCADA / Modbus TCP. Naše dohľadové centrum v reálnom čase sleduje parametre každého stringu a striedača. V prípade akejkoľvek anomálie zabezpečujeme spoľahlivú technickú podporu a odborný záručný i pozáručný servis.',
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
          name: 'Fotovoltika pre firmy a priemysel',
          item: `${SITE_URL}/fotovoltika-pre-firmy`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/fotovoltika-pre-firmy#service`,
      name: 'Fotovoltika pre firmy a priemysel',
      serviceType: 'Komerčné a priemyselné fotovoltické elektrárne',
      description:
        'Návrh a realizácia lokálnych fotovoltických zdrojov od 10 kWp do 500+ kWp pre výrobné haly a administratívne objekty s programom Zelená podnikom.',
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
      title="Fotovoltika pre firmy | Zelená podnikom | Marvol s. r. o."
      description="Priemyselná a komerčná fotovoltika od 10 do 500+ kWp. Znížte prevádzkové náklady firmy, optimalizujte spotrebu a čerpajte dotácie z programu Zelená podnikom."
      canonicalPath="/fotovoltika-pre-firmy"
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
              {/* B2B Subsidy Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-400/10 border border-orange-400/30 text-orange-300 text-xs sm:text-sm font-bold tracking-wide">
                <BuildingOffice className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Program Zelená podnikom: Dotácia 35 % – 50 % oprávnených nákladov</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Fotovoltika pre firmy <br className="hidden sm:block" />
                od 10 kWp do 500+ kWp
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Ochráňte svoj podnik pred volatilitou energetického trhu. Zabezpečujeme inžiniering komerčných solárnych elektrární na kľúč v legislatívnom režime <strong className="text-white">Lokálneho zdroja</strong>, so znížením 15-minútových špičiek a návratnosťou už od 3 rokov.
              </p>

              {/* B2B Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 ">
                  <div className="text-white font-black text-xl sm:text-2xl">Do 500 kWp</div>
                  <div className="text-slate-400 text-xs mt-0.5">Lokálny zdroj OZE</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 ">
                  <div className="text-emerald-400 font-black text-xl sm:text-2xl">3 – 5 rokov</div>
                  <div className="text-slate-400 text-xs mt-0.5">Typická návratnosť FVE</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5  col-span-2 sm:col-span-1">
                  <div className="text-white font-black text-xl sm:text-2xl">ESG & CO₂</div>
                  <div className="text-slate-400 text-xs mt-0.5">Zelený audit & certifikácia</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer"
                >
                  Vyžiadať energetický audit & ponuku
                </a>
                <a
                  href="#referencie-b2b"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 text-center transition-colors cursor-pointer"
                >
                  Prípadové štúdie firiem
                </a>
              </div>
            </div>

            {/* Visual Value Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-orange-400/25 bg-slate-900">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/realizacia-hala-dron-2.jpg"
                    alt="Letecký záber fotovoltickej elektrárne na streche priemyselnej haly"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-orange-400/40 text-orange-300 font-semibold text-xs flex items-center gap-1.5">
                    <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>Priemyselná FVE inštalácia</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-orange-400/40 text-orange-300 font-bold text-xs rounded-full">
                    Lokálny Zdroj
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/95 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Ploché strechy výrobných & logistických hál</span>
                      <span className="text-orange-300 font-bold">Režim Lokálneho zdroja</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Staticky overené bezpenetračné uloženie s aerodynamickým odľahčením konštrukcie.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                    <span>Návratnosť od 3 rokov</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                    <span>Dotácia Zelená podnikom</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                    <span>VN/NN inžiniering</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                    <span>Dispečerský dohľad 24/7</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Lokálny zdroj & Zelená podnikom Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-orange-300 text-xs font-bold px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30 inline-flex items-center gap-1.5">
              <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>Legislatíva &amp; Dotácie</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Maximálny profit: Lokálny zdroj & Zelená podnikom
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Využite slovenské legislatívne výhody na zníženie distribučných poplatkov a získajte až 50 % investície späť prostredníctvom štátneho grantu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Lokálny Zdroj Card */}
            <div className="bg-slate-900/70 border border-orange-400/20 hover:border-orange-400/50 transition-colors rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-orange-400/10 border border-orange-400/30 flex items-center justify-center text-orange-400">
                <BuildingColumns className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-black text-white">Zákon č. 309/2009 Z. z. – Lokálny zdroj</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Inštalácia v režime Lokálneho zdroja (do 500 kWp) je určená pre výrobné podniky, poľnohospodárov a logistické areály. Umožňuje spotrebovať vlastnú solárnu energiu priamo na mieste výroby.
              </p>
              
              <div className="space-y-3 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                  <span><strong>Priama spotreba na mieste:</strong> Vyrobenú elektrinu okamžite spotrebúvate vo výrobe, čím priamo nahrádzate drahú nakupovanú energiu zo siete.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                  <span><strong>Zjednodušený proces pripojenia:</strong> Prednostné schvaľovanie v distribučných spoločnostiach SSD, ZSD a VSD.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-orange-400 shrink-0 inline-block" />
                  <span><strong>Bezplatný prenos prebytkov:</strong> Možnosť legálnej dodávky nespotrebovanej energie do siete alebo akumulácie do batériového úložiska.</span>
                </div>
              </div>
            </div>

            {/* Zelená podnikom Card */}
            <div className="bg-slate-900/70 border border-orange-400/20 hover:border-orange-400/50 transition-colors rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CurrencyEuro className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-black text-white">Dotácia Zelená podnikom (SIEA)</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Nenávratný finančný príspevok z európskych fondov a národných programov pre mikro, malé, stredné aj veľké podniky na území celého Slovenska.
              </p>
              
              <div className="space-y-3 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 inline-block" />
                  <span><strong>Financovanie 35 % až 50 %:</strong> Výrazné skrátenie návratnosti investície na 2 až 3,5 roka.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 inline-block" />
                  <span><strong>Povinný energetický audit:</strong> Náš certifikovaný audítor vypracuje audit presne podľa metodiky SIEA.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 inline-block" />
                  <span><strong>Podpora fotovoltiky aj batérií (BESS):</strong> Dotáciu je možné uplatniť na panely, meniče aj veľkokapacitné batérie.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / References */}
      <section id="referencie-b2b" className="py-20 bg-slate-900 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-orange-300 text-xs font-bold px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30 inline-flex items-center gap-1.5">
              <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>Skutočné výsledky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Prípadové štúdie priemyselných inštalácií
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Pozrite sa, ako pomáhame slovenským podnikom šetriť desaťtisíce eur ročne a stabilizovať výrobné náklady.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-orange-400/20 rounded-2xl p-4 flex flex-col space-y-3 hover:border-orange-400/50 transition-colors group"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
                  <SmartImage
                    src={study.image}
                    alt={study.alt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <BuildingOffice className="w-4 h-4 text-orange-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                    {study.category}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Industrial Inverter & Switchboard Showcase */}
          <div className="mt-14 rounded-3xl overflow-hidden border border-orange-400/20 bg-slate-900/60 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative group rounded-2xl overflow-hidden border border-slate-800">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <SmartImage
                    src="/realizacie/detail-striedace-rozvadzace.jpg"
                    alt="Nainštalované striedače a rozvádzače v technickej miestnosti komerčnej fotovoltiky"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-slate-950/90 border border-orange-400/40 text-orange-300 font-medium text-xs inline-flex items-center gap-1.5">
                    <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>Priemyselná rozvodňa FVE</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <span className="text-orange-300 text-xs font-bold px-2.5 py-1 rounded bg-orange-400/10 border border-orange-400/30">
                  Priemyselná spoľahlivosť
                </span>
                <h3 className="text-2xl font-black text-white">
                  Komerčné striedače a inteligentný energetický manažment
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Používame vysokoúčinné priemyselné reťazcové striedače s viacnásobnými MPPT trackermi, integrovanou ochranou proti oblúkovému skratu (AFCI) a telemetrickým prepojením na energetický dispečing.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                    Účinnosť striedačov &gt; 98,7 %
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                    Automatické obmedzenie pri záporných cenách
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                    Ochrana trafostanice a VN rozvodne
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Capabilities & Step-by-Step Workflow */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-orange-300 text-xs font-bold px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30 inline-flex items-center gap-1.5">
              <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>Firemný proces</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Od 15-minútovej analýzy po spustenie s minimálnou odstávkou
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Rešpektujeme plynulosť vašej prevádzky. Všetky práce na streche realizujeme za plného chodu a nevyhnutné prepájanie hlavných rozvádzačov plánujeme na vopred dohodnuté servisné okná, víkendy či plánované odstávky.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-slate-900/60 border border-orange-400/20 hover:border-orange-400/45 transition-colors rounded-2xl p-5 space-y-2">
              <div className="text-3xl font-black text-white">1</div>
              <h3 className="text-base font-bold text-white">Analýza diagramu</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Preskúmame vaše 15-minútové odberové maximá a navrhneme presný výkon bez zbytočných prebytkov.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-orange-400/20 hover:border-orange-400/45 transition-colors rounded-2xl p-5 space-y-2">
              <div className="text-3xl font-black text-white">2</div>
              <h3 className="text-base font-bold text-white">Statika &amp; Projekt</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Statické posúdenie strechy, požiarna ochrana (rapid shutdown) a projekt pre distribučnú spoločnosť.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-orange-400/20 hover:border-orange-400/45 transition-colors rounded-2xl p-5 space-y-2">
              <div className="text-3xl font-black text-white">3</div>
              <h3 className="text-base font-bold text-white">Audit &amp; Dotácia</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Vypracovanie energetického auditu a podanie kompletnej žiadosti o grant Zelená podnikom.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-orange-400/20 hover:border-orange-400/45 transition-colors rounded-2xl p-5 space-y-2">
              <div className="text-3xl font-black text-white">4</div>
              <h3 className="text-base font-bold text-white">Koordinovaná inštalácia</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Montáž balastných či trapézových systémov za chodu prevádzky a prepájanie VN/NN rozvádzačov počas dohodnutej technologickej odstávky.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-orange-400/20 hover:border-orange-400/45 transition-colors rounded-2xl p-5 space-y-2">
              <div className="text-3xl font-black text-white">5</div>
              <h3 className="text-base font-bold text-white">Revízia &amp; Servis</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Oficiálna revízna správa OPOS, kolaudácia, zapojenie do dispečingu a 24/7 monitoring s rýchlym servisom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-orange-300 text-xs font-bold px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30 inline-flex items-center gap-1.5">
              <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>B2B Otázky a Odpovede</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Najčastejšie otázky firiem k fotovoltike
            </h2>
            <p className="text-slate-400 text-sm">
              Zaujímajú vás technické detaily, leasingové možnosti alebo legislatívne otázky? Radi vám poradíme.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 hover:border-orange-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`firmy-faq-btn-${idx}`}
                    aria-controls={`firmy-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-orange-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-orange-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id={`firmy-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`firmy-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className={`${isOpen ? 'block' : 'hidden'} px-5 pb-5 text-slate-300 text-sm leading-relaxed pt-2`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B Lead Form Consultation Section */}
      <section id="dopyt" className="py-20 bg-slate-950 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-orange-300 text-xs font-bold px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30 inline-flex items-center gap-1.5">
                <BuildingOffice className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>B2B Konzultácia &amp; Audit</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Znížte energetické náklady vášho podniku
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Pošlite nám nezáväzný dopyt alebo ročnú faktúru za elektrinu. Náš B2B energetický špecialista pre vás spracuje model návratnosti a technické posúdenie realizácie.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-orange-400/10 border border-orange-400/30 flex items-center justify-center text-orange-400 shrink-0">
                    <Phone className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Priama B2B infolinka</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-orange-300 whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-orange-400/10 border border-orange-400/30 flex items-center justify-center text-orange-400 shrink-0">
                    <Mail className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Komerčné dopyty & projekty</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-orange-300">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-orange-400/10 border border-orange-400/30 flex items-center justify-center text-orange-400 shrink-0">
                    <Clipboard className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Právna forma & IČO</div>
                    <span className="text-white font-medium">{COMPANY_DETAILS.legalName} (IČO: {COMPANY_DETAILS.tax.ico})</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold">
                  <Link href="/realizacie" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-orange-300 transition-colors">
                    <BuildingOffice className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>Realizácie na priemyselných halách →</span>
                  </Link>
                  <Link href="/bateriove-uloziska-bess" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-300 transition-colors">
                    <Battery className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Priemyselné batérie BESS →</span>
                  </Link>
                  <Link href="/sluzby/navrh-projektu" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-violet-300 transition-colors">
                    <FileText className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>Projektovanie &amp; PVSOL →</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="fotovoltika-firma"
                source="page_fotovoltika_firma"
                title="B2B Dopyt na firemnú fotovoltiku"
                subtitle="Vyplňte kontaktné údaje vašej spoločnosti. Vypracujeme pre vás predbežnú štúdiu realizovateľnosti zdarma."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
