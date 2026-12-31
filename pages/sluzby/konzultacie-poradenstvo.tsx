import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { RelatedServicesSection } from '@/components/RelatedServicesSection';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { SunIcon, BoltIcon, ShieldIcon, FileTextIcon, CheckIcon, PhoneIcon, MailIcon, BuildingOfficeIcon } from '@/components/icons';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

export default function KonzultaciePoradenstvo() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Konzultácie a energetické poradenstvo', href: '/sluzby/konzultacie-poradenstvo' },
  ];

  const parameterCards = [
    {
      id: 'energeticky-audit',
      title: 'Energetický audit a profilácia spotreby',
      badge: '15-min diagramy IMS',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Podrobný rozbor vašich účtov za elektrinu a diagramov spotreby. Identifikujeme skryté straty a presne dimenzujeme systém bez zbytočného preplácania.',
      features: [
        'Detailná analýza odberového diagramu alebo ročných vyúčtovacích faktúr',
        'Identifikácia bázového zaťaženia domu či firmy (stály odber počas noci a víkendov)',
        'Analýza výkonových špičiek a odporúčanie na zníženie rezervovanej kapacity (MRK)',
        'Odhalenie neefektívnych spotrebičov a tepelných či energetických únikov',
        'Návrh vyváženého systému bez zbytočného a drahého predimenzovania',
      ],
    },
    {
      id: 'financny-model-roi',
      title: 'Finančný model a kalkulácia návratnosti ROI',
      badge: 'Reálna matematika úspor',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Matematicky podložená kalkulácia úspor očistená od marketingových sľubov. Počítame s reálnym vývojom cien silovej elektriny, distribúcie i degradáciou panelov.',
      features: [
        'Transparentný prepočet ročnej finančnej úspory v eurách s uvážením rastu cien energií',
        'Výpočet doby návratnosti (Payback Period) a čistej súčasnej hodnoty projektu (NPV)',
        'Porovnanie ekonomiky čisto fotovoltického systému vs. hybridného systému s batériou',
        'Započítanie ročnej degradácie fotovoltických panelov (iba 0,4 % ročne pri Tier 1 paneloch)',
        'Výpočet mernej ceny vyrobenej elektriny (LCOE) počas garantovanej 25-ročnej životnosti',
      ],
    },
    {
      id: 'dotacny-manazment-siea',
      title: 'Pomoc s vybavením dotácie SIEA',
      badge: 'Dotácia SIEA',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Pomôžeme vám s vybavením dotácie Zelená domácnostiam. Pripravíme technické podklady, revíznu správu a doklady k žiadosti. Registráciu, rezerváciu prostriedkov aj úplnú žiadosť podáva domácnosť; príspevok SIEA vypláca priamo na jej účet.',
      features: [
        'Bezplatné preverenie splnenia dotačných podmienok na liste vlastníctva nehnuteľnosti',
        'Výber optimálneho programu (Zelená domácnostiam, Zelená solidarita až 90 %, Zelená podnikom)',
        'Kontrola oprávnenosti zariadenia, technickej dokumentácie a revíznej správy podľa podmienok SIEA',
        'Usmernenie pre registráciu, rezerváciu prostriedkov a podanie žiadosti domácnosťou v systéme SIEA',
        'Pomoc s vybavením dotácie bez chýb – o schválení a poradí rezervácie rozhoduje SIEA',
      ],
    },
    {
      id: 'tarify-virtualna-bateria',
      title: 'Optimalizácia taríf, virtuálna batéria a spotové ceny',
      badge: 'Smart Management',
      badgeColor: 'border-violet-400/30 text-violet-300 bg-violet-400/10',
      description:
        'Strategické nastavenie zmlúv s dodávateľmi energií. Posúdime rentabilitu virtuálnej batérie verzus fyzického úložiska a možnosti obchodovania na spotovom trhu.',
      features: [
        'Nezávislé porovnanie ponúk dodávateľov na slovenskom trhu (ZSE, SSE, VSE, SPP, Magna Energia)',
        'Posúdenie výhodnosti virtuálnej batérie verzus fyzického LiFePO4 batériového úložiska',
        'Nastavenie stratégií dynamického nákupu a predaja elektriny na spotovom trhu OKTE',
        'Inteligentné riadenie spotreby energie a smart ohrev TÚV',
        'Inteligentné riadenie nabíjania elektromobilu z vlastných fotovoltických prebytkov',
      ],
    },
  ];

  const workflowSteps = [
    {
      step: '1',
      title: 'Zaslanie faktúr & úvodný rozhovor',
      description:
        'Zašlite nám vyúčtovaciu faktúru. Počas krátkeho rozhovoru zistíme vaše očakávania, energetické ciele a plánované spotrebiče v domácnosti či firme.',
    },
    {
      step: '2',
      title: 'Spracovanie energetického prepočtu',
      description:
        'Naši inžinieri namodelujú hodinový profil výroby a spotreby, vypočítajú mieru sebestačnosti a presnú ekonomickú návratnosť v horizonte 15 až 25 rokov.',
    },
    {
      step: '3',
      title: 'Osobná alebo online konzultácia',
      description:
        'Detailne vám odprezentujeme výsledky, vysvetlíme rozdiely medzi technológiami, porovnáme batériové systémy a preveríme nárok na dotáciu SIEA.',
    },
    {
      step: '4',
      title: 'Finálna ponuka s fixnou cenou',
      description:
        'Získate transparentnú cenovú ponuku s garantovanou fixnou cenou, súpisom certifikovaných komponentov a garantovaným termínom realizácie.',
    },
  ];

  const faqs = [
    {
      q: 'Je vstupná konzultácia a vypracovanie kalkulácie skutočne nezáväzné?',
      a: 'Áno, vstupná analýza vašej spotreby, kalkulácia úspor, overenie dotačného nároku aj vypracovanie technicko-ekonomického návrhu sú v Marvol s. r. o. 100 % bezplatné a úplne nezáväzné. Rozhodnutie o realizácii je plne na vás.',
    },
    {
      q: 'Aké podklady potrebujem pripraviť na konzultáciu?',
      a: 'Na prvotnú konzultáciu vám postačí posledná ročná vyúčtovacia faktúra za elektrickú energiu (prípadne mesačné zálohové platby), adresa nehnuteľnosti a informácia o spôsobe vykurovania (plyn, elektrické kúrenie, pelety) a ohrevu teplej vody.',
    },
    {
      q: 'Oplatí sa mi viac fyzická batéria alebo virtuálna batéria?',
      a: 'Virtuálna batéria vyzerá lákavo z dôvodu nízkej počiatočnej investície, avšak pri spätnom odbere zaplatíte vysoké distribučné a sieťové poplatky (cca 50 až 60 % ceny elektriny) a navyše nefunguje pri výpadku prúdu. Fyzická LiFePO4 batéria uchováva 100 % energie úplne zadarmo a funguje ako plnohodnotné UPS zálohovanie pri výpadku distribučnej siete.',
    },
    {
      q: 'Aké podmienky musím splniť pre získanie dotácie Zelená domácnostiam?',
      a: 'Nehnuteľnosť musí byť na liste vlastníctva evidovaná ako rodinný dom a nesmie byť vo vlastníctve právnickej osoby ani využívaná na komerčné účely v prevažujúcej miere. Marvol vám pomôže s vybavením dotácie; registráciu a rezerváciu prostriedkov podáva domácnosť v systéme SIEA.',
    },
    {
      q: 'Poskytujete konzultácie aj pre bytové domy a firmy?',
      a: 'Áno, špecializujeme sa na komerčné energetické audity, fotovoltiku pre výrobné podniky, logistické haly, bytové domy i čerpanie dotačného programu Zelená podnikom. Pripravíme analýzu 15-minútových odberových diagramov a posúdenie rezervovanej kapacity.',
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
          name: 'Konzultácie a energetické poradenstvo',
          item: `${SITE_URL}/sluzby/konzultacie-poradenstvo`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/sluzby/konzultacie-poradenstvo#service`,
      name: 'Energetické poradenstvo & Konzultácie fotovoltiky',
      serviceType: 'Energetické audity, analýza spotreby a dotácie SIEA',
      description:
        'Energetické konzultácie, analýza spotreby, výpočet návratnosti a dotačné poradenstvo SIEA. Prehľadný prepočet úspor s Marvol s. r. o.',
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
      title="Energetické poradenstvo & Konzultácie fotovoltiky | Marvol"
      description="Nezávislé energetické poradenstvo, analýza spotreby, audit návratnosti a dotácie SIEA. Maximalizujte úspory energie a investujte bez rizika s Marvol."
      canonicalPath="/sluzby/konzultacie-poradenstvo"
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
                <SunIcon className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Dátami podložená návratnosť investície</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Energetické poradenstvo, <br className="hidden sm:block" />
                analýza spotreby a dotácie SIEA
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Neplaťte za elektrinu viac, ako musíte. Posúdime váš profil spotreby, navrhneme optimálny výkon fotovoltiky, vypočítame reálnu návratnosť a <strong className="text-white">pomôžeme vám s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span> (do 1 000 €, so zvýhodnením do 1 150 €, Solidarita až 90 %)</strong>.
              </p>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-emerald-400 font-black text-xl sm:text-2xl">Až 80 %</div>
                  <div className="text-slate-300 text-xs mt-0.5">Zníženie ročných výdavkov</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">5 – 10,5 r.</div>
                  <div className="text-slate-400 text-xs mt-0.5">Orientačná návratnosť (domy)</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">SIEA Dotácia</div>
                  <div className="text-slate-400 text-xs mt-0.5">Pomoc s vybavením žiadosti bez chýb</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">0 €</div>
                  <div className="text-slate-400 text-xs mt-0.5">Vstupná analýza a kalkulácia</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  Dohodnúť bezplatnú konzultáciu
                </a>
                <a
                  href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Zavolajte poradcovi:</span>
                  <span className="whitespace-nowrap">{COMPANY_DETAILS.contact.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Feature Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-violet-400/25 bg-slate-900/90 backdrop-blur-xl">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/realizacia-pozemna-1.jpg"
                    alt="Fotovoltické panely osadené na pozemnej konštrukcii v teréne"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-violet-400/40 text-violet-300 font-semibold text-xs flex items-center gap-1.5">
                    <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>Energetické poradenstvo</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-violet-400/40 text-violet-300 font-bold text-xs rounded-full">
                    Bezplatný Audit
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Osobná analýza návratnosti &amp; úspor</span>
                      <span className="text-violet-300 font-bold">100 % Nezávislé</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Vypracovanie modelového rozpočtu, výpočet úspory na 25 rokov a overenie nároku na dotáciu.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900/90 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Kalkulácia bez skrytých poplatkov</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Pomoc s vybavením dotácie SIEA</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Smart riadenie energetickej záťaže</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-violet-400 shrink-0 inline" />
                    <span>Riešenia pre rodinné domy aj firmy</span>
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
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Analytické portfólio</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Služby energetického poradenstva
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Od optimalizácie faktúr pre domácnosť až po komplexné audity a dotačný manažment pre podnikateľov.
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
                      <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                      <span>{highlightZelenaDomacnostiam(card.badge)}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight mb-2">
                    {highlightZelenaDomacnostiam(card.title)}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {highlightZelenaDomacnostiam(card.description)}
                  </p>

                  <div className="space-y-2.5 mb-8 pt-4">
                    <div className="text-[11px] font-semibold text-slate-400 mb-1">
                      Rozsah analytických činností:
                    </div>
                    {card.features.map((feat, idx) => {
                      const isWallboxFeat = feat.toLowerCase().includes('elektromobil');
                      return (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckIcon className={`w-4 h-4 ${isWallboxFeat ? 'text-teal-400' : 'text-violet-400'} shrink-0`} />
                          <span>{highlightZelenaDomacnostiam(feat)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <a
                    href="#dopyt"
                    className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-center inline-flex items-center justify-center text-sm transition-colors cursor-pointer"
                  >
                    Konzultovať túto oblasť
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4-Step Process Roadmap */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Priebeh spolupráce</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ako prebieha energetické poradenstvo
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Rýchla a vecná cesta k zníženiu nákladov na energiu bez zbytočného zdržiavania.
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

          <div className="mt-12 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-emerald-400 font-bold text-base sm:text-lg">
                Pomoc s vybavením dotácie bez chýb
              </div>
              <div className="text-slate-300 text-xs sm:text-sm">
                Skontrolujeme oprávnenosť zariadenia, technickú dokumentáciu a revíziu, aby žiadosť spĺňala podmienky SIEA. O schválení a poradí rezervácie rozhoduje SIEA.
              </div>
            </div>
            <a
              href="#dopyt"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Overiť dotáciu na váš dom
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-violet-300 text-xs font-semibold px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/30 inline-flex items-center gap-1.5">
              <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko o návratnosti, auditoch a dotáciách
            </h2>
            <p className="text-slate-400 text-sm">
              Máte otázky ohľadom virtuálnej batérie alebo štátnych príspevkov? Radi vám všetko objasníme.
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
                    id={`konzultacie-faq-btn-${idx}`}
                    aria-controls={`konzultacie-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-violet-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{highlightZelenaDomacnostiam(faq.q)}</span>
                    <span
                      className={`text-xl text-violet-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    id={`konzultacie-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`konzultacie-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className={`${isOpen ? 'block' : 'hidden'} px-5 pb-5 text-slate-300 text-sm leading-relaxed pt-3`}
                  >
                    {highlightZelenaDomacnostiam(faq.a)}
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
                <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span>Bezplatná konzultácia</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Dohodnite si bezplatnú energetickú konzultáciu
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Získajte nezávislé posúdenie vašej spotreby, kalkuláciu úspor a preverenie dotácie od našich špecialistov. Stačí vyplniť krátky formulár.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-violet-400/10 border border-violet-400/30 flex items-center justify-center text-violet-400 font-bold shrink-0">
                    <PhoneIcon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Priamy kontakt na energetického poradcu</div>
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
                    <div className="text-xs text-slate-400">E-mail pre zasielanie vyúčtovacích faktúr</div>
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
                <div className="font-semibold text-slate-300">Záväzok energetickej nezávislosti:</div>
                <div>Naše výpočty vychádzajú z reálnych klimatických údajov SHMÚ a presných technických parametrov komponentov. Žiadne skreslené dáta.</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="vseobecny-kontakt"
                source="page_sluzby_konzultacie_poradenstvo"
                title="Dohodnite si bezplatnú energetickú konzultáciu"
                subtitle="Získajte nezávislé posúdenie vašej spotreby, kalkuláciu úspor a preverenie dotácie od našich špecialistov."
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
            badge: 'Projektovanie',
            title: 'Návrh projektu & 3D simulácia',
            description: 'Elektrotechnická projektová dokumentácia, jednopólové schémy a posúdenie oslnenia strechy.',
          },
          {
            href: '/sluzby/revizie-dotacie',
            badge: 'Dotácie SIEA',
            title: 'Revízie OPOS & Dotácie SIEA',
            description: 'Príprava revíznej správy a technických podkladov pre Zelená domácnostiam a Zelená podnikom.',
          },
          {
            href: '/bateriove-uloziska-bess',
            badge: 'Akumulácia & EV',
            title: 'Batériové úložiská BESS & Wallbox',
            description: 'Porovnanie fyzického LiFePO4 úložiska s virtuálnou batériou a inteligentné nabíjanie elektromobilu.',
          },
        ]}
      />
    </Layout>
  );
}
