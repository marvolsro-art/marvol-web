import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { RelatedServicesSection } from '@/components/RelatedServicesSection';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { SunIcon, BoltIcon, ShieldIcon, FileTextIcon, CheckIcon, PhoneIcon, MailIcon, BuildingOfficeIcon } from '@/components/icons';

export default function NavrhProjektu() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Návrh projektu & Projektovanie', href: '/sluzby/navrh-projektu' },
  ];

  const parameterCards = [
    {
      id: 'analyza-oslnenia-pvsol',
      title: 'Fotometrická 3D simulácia a analýza zatienenia',
      badge: 'Simulácia PV*SOL',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Pred návrhom rozloženia panelov vyhodnocujeme geometriu strechy, orientáciu k svetovým stranám a vplyv lokálneho tienenia počas roka.',
      features: [
        'Modelovanie strešných rovín, sklonu a azimutu podľa skutočných rozmerov objektu',
        'Posúdenie tieňov z komínov, vikierov, atík, bleskozvodov a okolitej zelene',
        'Rozdelenie panelov do samostatných MPPT stringov pre rovnomernú prevádzku',
        'Posúdenie potreby výkonových optimizérov na členitých alebo čiastočne tienených strechách',
        'Odhad očakávanej ročnej výroby a sezónneho priebehu produkcie',
      ],
    },
    {
      id: 'elektrotechnicka-dokumentacia',
      title: 'Elektrotechnická dokumentácia a jednopólové schémy',
      badge: 'STN 33 2000-7-712',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Prehľadná výkresová a technická dokumentácia slúži ako presný podklad pre montážny tím, revízneho technika aj distribučnú spoločnosť.',
      features: [
        'Jednopólová schéma zapojenia jednosmernej (DC) aj striedavej (AC) časti elektrárne',
        'Návrh prierezov solárnych a silových vodičov s ohľadom na dĺžku trás a úbytok napätia',
        'Špecifikácia istiacich prvkov, prúdových chráničov a prepäťových ochrán SPD',
        'Riešenie uzemnenia, ochranného pospájania nosnej konštrukcie a koordinácie s bleskozvodom',
        'Návrh zapojenia záložného okruhu (EPS / Backup) a merania cez Smart Meter',
      ],
    },
    {
      id: 'pripojenie-distribucia',
      title: 'Podklady pre pripojenie do distribučnej sústavy',
      badge: 'SSD • ZSD • VSD',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Dokumentáciu pripravujeme podľa aktuálnych technických podmienok regionálnych prevádzkovateľov distribučných sústav pre domy aj firmy.',
      features: [
        'Technické podklady pre pripojenie malého zdroja na rodinnom dome',
        'Projektová dokumentácia pre firemné inštalácie a lokálne zdroje podľa zákona č. 309/2009 Z. z.',
        'Návrh nastavenia sieťových ochrán striedača a riadenia činného výkonu',
        'Riešenie obmedzenia pretokov do siete tam, kde to vyžadujú podmienky pripojenia',
        'Návrh externého rozpadového miesta a telemetrie pri komerčných zdrojoch',
      ],
    },
    {
      id: 'dispozicia-konstrukcia',
      title: 'Dispozícia technológie a návrh nosnej konštrukcie',
      badge: 'Konštrukcia & Statika',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Každý typ strešnej krytiny a technickej miestnosti vyžaduje zodpovedajúce kotvenie, bezpečné odstupy a premyslené vedenie káblových trás.',
      features: [
        'Výber kotviaceho systému pre škridlu, falcovaný plech, trapézový plech alebo fóliovú strechu',
        'Návrh balastnej aerodynamickej konštrukcie pre ploché strechy bez kotvenia cez hydroizoláciu',
        'Koordinácia statického posúdenia pri priemyselných halách a väčších strešných poliach',
        'Určenie vhodného umiestnenia striedača, rozvádzačov a batériového úložiska BESS',
        'Zabezpečenie servisných uličiek, odvetrania a požiarnobezpečnostných odstupov',
      ],
    },
  ];

  const workflowSteps = [
    {
      step: '1',
      title: 'Zber podkladov a obhliadka',
      description:
        'Skontrolujeme vyúčtovaciu faktúru za elektrinu, rozmery a stav strechy, možnosti vedenia káblov aj existujúci domový alebo firemný rozvádzač.',
    },
    {
      step: '2',
      title: 'Technický návrh a simulácia',
      description:
        'Navrhneme výkon elektrárne, rozmiestnenie panelov, vhodný striedač s batériovým úložiskom a pri členitých strechách doplníme 3D model zatienenia.',
    },
    {
      step: '3',
      title: 'Schémy a žiadosť o pripojenie',
      description:
        'Spracujeme technickú správu, jednopólovú schému zapojenia a kompletné prílohy potrebné na podanie žiadosti u distribučnej spoločnosti.',
    },
    {
      step: '4',
      title: 'Dokumentácia skutočného stavu',
      description:
        'Po dokončení montáže odovzdáme dokumentáciu skutočného vyhotovenia ako podklad pre východiskovú revíziu OPOS, distribúciu a dotačnú agendu.',
    },
  ];



  const faqs = [
    {
      q: 'Prečo je 3D analýza zatienenia taká dôležitá pred montážou panelov?',
      a: 'Aj malý lokálny tieň z komína, vikiera či susedného stromu na jedinom solárnom článku môže znížiť výkon celého stringu o 30 až 50 %. Pri zložitejších strechách preto ponúkame možnosť fotometrickej 3D simulácie v PV*SOL, ktorá presne nasimuluje dráhu slnka počas celých 8 760 hodín v roku. Vďaka tomu panely umiestnime iba na nezatienené plochy alebo navrhneme výkonové optimizéry, čím ochránime vašu investíciu.',
    },
    {
      q: 'Aký je rozdiel medzi projektom pre rodinný dom a komerčnú firmu?',
      a: 'Rodinné domy sa štandardne pripájajú v zjednodušenom režime ako mikrozdroj do 10,8 kW, kde postačuje schéma skutočného vyhotovenia a revízia. Firmy a lokálne zdroje nad 10,8 kW vyžadujú autorizovaný elektrotechnický projekt, posúdenie spätnej dodávky do siete, návrh externého rozpadového miesta a často aj statický posudok krovu výrobnej haly.',
    },
    {
      q: 'Musí mať projekt fotovoltiky autorizačnú pečiatku?',
      a: 'Pre pripojenie štandardného mikrozdroja do 10,8 kW distribúcia vyžaduje jednopólovú schému zapojenia a protokol o nastavení ochrán potvrdený odborníkom. Pri inštaláciách nad 10,8 kW, komerčných objektoch a stavbách vyžadujúcich stavebné povolenie je autorizovaný projektant s osvedčením SKSI zákonnou požiadavkou.',
    },
    {
      q: 'Koľko trvá vypracovanie kompletného projektu?',
      a: 'Štandardný projekt pre rodinný dom s jednopólovou schémou a možnosťou 3D fotometrickej simulácie pripravíme do 3 až 5 pracovných dní. Komplexné komerčné projekty pre priemyselné budovy a firmy trvajú obvykle 1 až 2 týždne v závislosti od dostupnosti podkladov.',
    },
    {
      q: 'Čo ak distribútor zamietne žiadosť o pripojenie z dôvodu kapacity siete?',
      a: 'V regiónoch s preťaženou distribučnou sieťou môže distribútor obmedziť dodávku do siete. V takom prípade náš projektant navrhne systém s nulovým prietokom do siete (Zero Export) alebo hybridný systém s batériovým úložiskom, ktorý distribúcia bezodkladne schváli, pretože sieť nijako nezaťažuje.',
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
          name: 'Návrh projektu & Projektovanie',
          item: `${SITE_URL}/sluzby/navrh-projektu`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/sluzby/navrh-projektu#service`,
      name: 'Návrh projektu fotovoltiky & inžiniering',
      serviceType: 'Elektrotechnické projektovanie a možnosť 3D analýzy zatienenia',
      description:
        'Elektrotechnický návrh fotovoltiky, možnosť 3D analýzy zatienenia v PV*SOL a jednopólové schémy. Projektová dokumentácia pre SSD, ZSD, VSD a stavebný úrad.',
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
      title="Návrh projektu fotovoltiky & inžiniering | Marvol s. r. o."
      description="Elektrotechnický návrh fotovoltiky, možnosť 3D analýzy zatienenia v PV*SOL a jednopólové schémy. Projektová dokumentácia pre SSD, ZSD, VSD a stavebný úrad."
      canonicalPath="/sluzby/navrh-projektu"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-400/10 border border-violet-400/30 text-violet-300 text-xs sm:text-sm font-bold tracking-wide">
                <FileTextIcon className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Elektrotechnické projektovanie &amp; možnosť 3D modelu</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Návrh projektu fotovoltiky <br className="hidden sm:block" />
                s možnosťou 3D analýzy
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Získajte precíznu projektovú dokumentáciu, fotometrickú simuláciu oslnenia a jednopólové schémy zapojenia. Navrhujeme fotovoltické systémy bez kompromisov s <strong className="text-white">garanciou schválenia</strong> u distribučných spoločností SSD, ZSD a VSD.
              </p>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">PV*SOL</div>
                  <div className="text-slate-400 text-xs mt-0.5">3D simulácia zatienenia</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">8 760 h</div>
                  <div className="text-slate-400 text-xs mt-0.5">Ročná dráha slnka</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">0 €</div>
                  <div className="text-slate-400 text-xs mt-0.5">Vstupný návrh riešenia</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">STN</div>
                  <div className="text-slate-400 text-xs mt-0.5">Súlad s platnými normami</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  Nezáväzný dopyt na projekt
                </a>
                <a
                  href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Zavolajte projektantovi:</span>
                  <span className="whitespace-nowrap">{COMPANY_DETAILS.contact.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Feature Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-violet-400/25 bg-slate-900/90 backdrop-blur-xl">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/po-hala.jpg"
                    alt="Letecký záber plochej strechy priemyselnej haly s rozmiestnenými fotovoltickými panelmi"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-violet-400/40 text-violet-300 font-semibold text-xs flex items-center gap-1.5">
                    <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>Možnosť 3D modelovania</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-violet-400/40 text-violet-300 font-bold text-xs rounded-full">
                    PV*SOL Premium
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Optimalizácia &amp; možnosť 3D modelu</span>
                      <span className="text-violet-300 font-bold">SSD • ZSD • VSD</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Kompletná projektová dokumentácia pre schválenie SSD, ZSD a VSD na prvé podanie.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900/90 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Hodinová simulácia 8 760 h</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Jednopólové schémy zapojenia</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Statický posudok krovu</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Garancia schválenia distribúciou</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* 4 Parameter Cards Section: Rozsah návrhu */}
      <section id="parametre" className="py-20 bg-slate-950 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Rozsah projektovej prípravy</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Čo zahŕňa technický návrh a projekt fotovoltiky
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Dôkladná príprava pred montážou predchádza stratám výkonu z tienenia, komplikáciám pri revízii aj vráteniu žiadosti distribučnou spoločnosťou.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {parameterCards.map((card) => (
              <div
                key={card.id}
                className="bg-slate-900/60 border border-violet-400/20 hover:border-violet-400/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5 ${card.badgeColor}`}>
                      <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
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
                      Súčasti spracovania:
                    </div>
                    {card.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckIcon className="w-4 h-4 text-violet-400 shrink-0" />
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
                    Konzultovať technický návrh
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process Roadmap: Postup projektovania */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Postup spracovania</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ako prebieha návrh a projektovanie krok za krokom
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Od úvodného posúdenia strechy a spotreby až po dokumentáciu pripravenú na schválenie pripojenia a montáž.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div key={step.step} className="bg-slate-950/60 border border-violet-400/20 hover:border-violet-400/45 transition-colors rounded-2xl p-6 relative">
                <div className="text-4xl font-black text-white mb-2">{step.step}</div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-violet-400/10 border border-violet-400/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-violet-300 font-bold text-base sm:text-lg">
                Projektová príprava pre rodinné domy aj priemyselné objekty
              </div>
              <div className="text-slate-300 text-xs sm:text-sm">
                Dokumentáciu prispôsobujeme režimu pripojenia – od malého zdroja pre domácnosť až po autorizovaný projekt lokálneho zdroja pre firmu.
              </div>
            </div>
            <a
              href="#dopyt"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Vyžiadať návrh projektu
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko o projektovaní fotovoltických elektrární
            </h2>
            <p className="text-slate-400 text-sm">
              Máte špecifický projekt alebo atypickú strechu? Naši inžinieri sú pripravení zodpovedať vaše otázky.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 hover:border-violet-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`navrh-faq-btn-${idx}`}
                    aria-controls={`navrh-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-violet-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`text-xl text-violet-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    id={`navrh-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`navrh-faq-btn-${idx}`}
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
              <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
                <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span>Bezplatný technický návrh</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Nezáväzný dopyt na projekt fotovoltiky
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Zašlite nám adresu nehnuteľnosti alebo pôdorys strechy a naši inžinieri pripravia technický návrh s možnosťou 3D simulácie oslnenia a predbežnú kalkuláciu.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-violet-400/10 border border-violet-400/30 flex items-center justify-center text-violet-400 font-bold shrink-0">
                    <PhoneIcon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Priamy kontakt na projektantov</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[48px] py-2 text-white font-bold hover:text-violet-300 transition-colors whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-violet-400/10 border border-violet-400/30 flex items-center justify-center text-violet-400 font-bold shrink-0">
                    <MailIcon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Projektové oddelenie</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] min-h-[48px] py-2 text-white font-bold hover:text-violet-300 transition-colors">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-violet-400/10 border border-violet-400/30 flex items-center justify-center text-violet-400 font-bold shrink-0">
                    <BuildingOfficeIcon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Sídlo spoločnosti</div>
                    <span className="text-white font-medium">{COMPANY_DETAILS.seat.fullAddress}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="font-semibold text-slate-300">Inžiniersky servis Marvol s. r. o.:</div>
                <div>Projektovú dokumentáciu spracúvame v súlade s platnými technickými podmienkami prevádzkovateľov distribučných sústav SSD, ZSD a VSD.</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="fotovoltika-dom"
                source="page_sluzby_navrh_projektu"
                title="Nezáväzný dopyt na projekt fotovoltiky"
                subtitle="Zašlite nám adresu nehnuteľnosti alebo pôdorys strechy a naši inžinieri pripravia technický návrh s možnosťou 3D vizualizácie a kalkuláciu."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>

      <RelatedServicesSection
        items={[
          {
            href: '/sluzby/instalacia-montaz',
            badge: 'Realizácia na kľúč',
            title: 'Montáž a inštalácia fotovoltiky',
            description: 'Odborná montáž nosných konštrukcií, panelov, hybridných striedačov a batériových úložísk podľa projektu.',
          },
          {
            href: '/sluzby/revizie-dotacie',
            badge: 'OPOS § 24 & SIEA',
            title: 'Úradné revízie & Dotácie SIEA',
            description: 'Východiskové revízne správy pre distribučnú spoločnosť a pomoc s podkladmi k dotácii Zelená domácnostiam.',
          },
          {
            href: '/fotovoltika-pre-firmy',
            badge: 'B2B inžiniering',
            title: 'Fotovoltika pre firmy a priemysel',
            description: 'Návrh a realizácia lokálnych fotovoltických zdrojov od 10 do 500+ kWp vrátane energetického auditu.',
          },
        ]}
      />
    </Layout>
  );
}
