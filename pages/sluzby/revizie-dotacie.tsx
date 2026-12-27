import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { RelatedServicesSection } from '@/components/RelatedServicesSection';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { SunIcon, BoltIcon, ShieldIcon, FileTextIcon, CheckIcon, PhoneIcon, MailIcon, BuildingOfficeIcon } from '@/components/icons';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

export default function RevizieDotacie() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Revízie & Dotácie SIEA', href: '/sluzby/revizie-dotacie' },
  ];

  const parameterCards = [
    {
      id: 'vychodiskove-revizie-opos',
      title: 'Východiskové revízie fotovoltiky a batérií (OPOS)',
      badge: 'Vyhláška MPSVR č. 508/2009 Z. z.',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description:
        'Oficiálna revízna správa s guľatou pečiatkou revízneho technika podľa § 24. Zákonný doklad nevyhnutný pre pripojenie do distribučnej siete a výmenu elektromera.',
      features: [
        'Oficiálna revízna správa vypracovaná certifikovaným revíznym technikom s pečiatkou § 24',
        'Zákonná podmienka pre uzavretie zmluvy s distribučnou spoločnosťou a výmenu elektromera',
        'Meranie izolačných odporov DC káblov a stringov pri skúšobnom napätí 1 000 V DC',
        'Overenie impedancie poruchovej slučky (Zs) a dotykového napätia na striedači',
        'Testovanie vypínacích časov a prúdov prúdových chráničov (RCD typ B na ochranu pred DC zložkou)',
      ],
    },
    {
      id: 'periodicke-prehliadky-termovizia',
      title: 'Periodické prehliadky a termovízna diagnostika',
      badge: 'Termokamera Fluke / STN EN 62446',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description:
        'Pravidelný servis a termovízna kontrola zabraňujúca zlyhaniu panelov i rozvádzačov. Nevyhnutné pre trvalú platnosť poistných zmlúv a záruk.',
      features: [
        'Pravidelná odborná kontrola fotovoltických elektrární, rozvádzačov a batérií pre firmy aj domy',
        'Termovízna kontrola panelov zameraná na vyhľadávanie poškodených článkov a prehriatych hot-spotov',
        'Kontrola oteplenia spojov, svoriek a istiacich prvkov v DC/AC rozvádzačoch pod plnou záťažou',
        'Preverenie stavu a opotrebenia kaziet prepäťových ochrán (SPD) pred a po búrkovej sezóne',
        'Vystavenie periodickej revíznej správy vyžadovanej poisťovňami pre bezproblémové krytie škôd',
      ],
    },
    {
      id: 'dotacie-zelena-domacnostiam',
      title: 'Vybavenie dotácie Zelená domácnostiam (do 1 000 €, so zvýhodnením do 1 150 €)',
      badge: 'SIEA Zelená domácnostiam',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description:
        'Pomôžeme vám s vybavením dotácie Zelená domácnostiam. Pripravíme technické podklady, revíznu správu a doklady k žiadosti. Registráciu, rezerváciu prostriedkov aj úplnú žiadosť podáva domácnosť; príspevok SIEA vypláca priamo na jej účet.',
      features: [
        'Kontrola oprávnenosti žiadateľa, zariadenia a listu vlastníctva nehnuteľnosti',
        'Príprava technických podkladov a revíznej správy pre registráciu a rezerváciu prostriedkov domácnosťou v systéme SIEA',
        'Inštalácia výhradne certifikovaných zariadení evidovaných v zozname oprávnených zariadení',
        'Pomoc s vybavením dotácie bez chýb – o schválení a poradí rezervácie rozhoduje SIEA',
        'Asistencia s vybavením dotácie pri programe Zelená solidarita pre nízkopríjmové domácnosti (financovanie až do 90 %)',
      ],
    },
    {
      id: 'dotacie-zelena-podnikom',
      title: 'Dotácie Zelená podnikom pre firmy a prevádzky',
      badge: 'Dotácie pre podniky',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description:
        'Financovanie zelených investícií pre podniky a prevádzky. Pomôžeme vám získať nenávratný finančný príspevok na zníženie energetickej náročnosti výroby.',
      features: [
        'Príprava podkladov a energetických posudkov pre malé a stredné podniky (MSP)',
        'Zabezpečenie povinného energetického auditu pre získanie nenávratného finančného príspevku',
        'Posúdenie súladu s kritériami dekarbonizácie a zásadou "Výrazne nenarušiť" (DNSH)',
        'Manažment žiadosti a komunikácia s riadiacimi orgánmi, audítormi a ministerstvami',
        'Asistencia pri monitorovaní a vykazovaní garantovaných úspor počas doby udržateľnosti projektu',
      ],
    },
  ];

  const workflowSteps = [
    {
      step: '1',
      title: 'Fyzická obhliadka & merania revíznym technikom',
      description:
        'Revízny technik dorazí na miesto a špičkovým kalibrovaným prístrojom Metrel/Megger premeria impedanciu slučiek, izolačný stav a vybavenie chráničov.',
    },
    {
      step: '2',
      title: 'Spracovanie revíznej správy OPOS',
      description:
        'Vyhodnotíme namerané hodnoty, zapíšeme parametre do úradného tlačiva a správu autorizujeme podpisom a pečiatkou revízneho technika podľa § 24.',
    },
    {
      step: '3',
      title: 'Pomoc s vybavením dotácie v systéme SIEA',
      description:
        'Pre potreby dotácie pripravíme revíznu správu, fotodokumentáciu výrobného štítku a doklady, ktoré domácnosť priloží k žiadosti v systéme SIEA.',
    },
    {
      step: '4',
      title: 'Odovzdanie správy & dotačnej dokumentácie',
      description:
        'Dostanete originál revíznej správy pre distribútora (SSD/ZSD/VSD) i poisťovňu s kompletnou dotačnou dokumentáciou.',
    },
  ];

  const faqs = [
    {
      q: 'Prečo je východisková revízna správa potrebná pre distribúciu?',
      a: 'Distribučné spoločnosti (Stredoslovenská distribučná SSD, Západoslovenská distribučná ZSD a Východoslovenská distribučná VSD) nepovolia trvalé pripojenie fotovoltiky do siete ani nevymenia elektromer za 4-kvadrantný bez platnej východiskovej revíznej správy OPOS. Táto správa je zákonnou garanciou, že fotovoltická elektráreň neohrozí stabilitu distribučnej sústavy ani bezpečnosť technikov pracujúcich na vedení.',
    },
    {
      q: 'Ako často sa musia vykonávať periodické revízie fotovoltiky?',
      a: 'Pre rodinné domy sa odporúča vykonať periodickú kontrolu a revíziu elektroinštalácie a fotovoltiky každé 3 až 4 roky (alebo podľa požiadavky konkrétnej poisťovne v poistnej zmluve). Pre podniky, firmy a výrobné areály sú lehoty striktne stanovené vyhláškou MPSVR SR č. 508/2009 Z. z. podľa vonkajších vplyvov prostredia (obvykle každé 2 až 3 roky).',
    },
    {
      q: 'Čo ak revízny technik zistí na inštalácii nedostatky?',
      a: 'Na rozdiel od bežných externých revíznych technikov disponuje Marvol s. r. o. vlastným montážnym a servisným tímom elektrikárov. Všetky zistené závady (napr. uvoľnené svorky, nedostatočné pospájanie, opotrebovaná prepäťová ochrana) dokážeme bezodkladne priamo na mieste odstrániť a vydať bezchybnú revíznu správu.',
    },
    {
      q: 'Koľko stojí revízia fotovoltickej elektrárne?',
      a: 'Pri inštaláciách na kľúč realizovaných spoločnosťou Marvol s. r. o. je kompletná východisková revízna správa OPOS už zahrnutá v cene diela bez akýchkoľvek skrytých doplatkov. V prípade samostatnej revízie externej elektrárne alebo periodickej prehliadky pripravíme cenovú ponuku podľa inštalovaného výkonu a počtu rozvádzačov.',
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
          name: 'Revízie & Dotácie SIEA',
          item: `${SITE_URL}/sluzby/revizie-dotacie`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/sluzby/revizie-dotacie#service`,
      name: 'Úradné revízie fotovoltiky (OPOS) & Dotácie SIEA',
      serviceType: 'Revízie elektrických zariadení OPOS a dotačný servis',
      description:
        'Odborné prehliadky a skúšky (OPOS) revíznym technikom (§ 24) a pomoc s vybavením štátnych dotácií SIEA Zelená domácnostiam (do 1 000 €, so zvýhodnením do 1 150 €) a Zelená podnikom.',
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
      title="Úradné revízie fotovoltiky (OPOS) & Dotácie SIEA | Marvol"
      description="Úradné revízne správy fotovoltiky (OPOS § 24) a pomoc s vybavením štátnych dotácií SIEA Zelená domácnostiam a Zelená podnikom."
      canonicalPath="/sluzby/revizie-dotacie"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-300 text-xs sm:text-sm font-bold tracking-wide">
                <FileTextIcon className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Revízny technik § 24 a dotácie SIEA do {COMPANY_DETAILS.subsidies.maxHomeSubsidy}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Úradné revízie fotovoltiky (OPOS) <br className="hidden sm:block" />
                a vybavenie dotácií SIEA
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Vystavujeme platné úradné revízne správy pre distribučné spoločnosti (SSD, ZSD, VSD) a stavebné úrady. Zároveň vám <strong className="text-white">pomôžeme s vybavením dotácií SIEA</strong> v programoch <span className="text-emerald-400">Zelená domácnostiam</span> a Zelená podnikom.
              </p>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">§ 24</div>
                  <div className="text-slate-400 text-xs mt-0.5">Revízny technik el. zar.</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">3 – 5 dní</div>
                  <div className="text-slate-400 text-xs mt-0.5">Lehota vystavenia správy</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">Dotácie SIEA</div>
                  <div className="text-slate-400 text-xs mt-0.5">Pomoc s vybavením žiadosti bez chýb</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 backdrop-blur-sm">
                  <div className="text-white font-black text-xl sm:text-2xl">100 %</div>
                  <div className="text-slate-300 text-xs mt-0.5">Schválenie distribúciou</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  Objednať revíziu alebo dotáciu
                </a>
                <a
                  href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Kontaktovať revízora:</span>
                  <span className="whitespace-nowrap">{COMPANY_DETAILS.contact.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Feature Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-sky-400/25 bg-slate-900/90 backdrop-blur-xl">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/detail-rozvadzac.jpg"
                    alt="Detail elektrického rozvádzača s istiacimi prvkami pre fotovoltický systém"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-sky-400/40 text-sky-300 font-semibold text-xs flex items-center gap-1.5">
                    <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Odborná revízia OPOS</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-sky-400/40 text-sky-300 font-bold text-xs rounded-full">
                    § 24 MPSVR SR
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Kalibrované meranie &amp; vybavenie dotácie</span>
                      <span className="text-sky-300 font-bold">100 % Platnosť</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Úradné revízne správy pre distribúciu (SSD/ZSD/VSD), poisťovne a preplatenie dotácie SIEA.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900/90 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-sky-400 shrink-0 inline" />
                    <span>Meranie izolačných stavov a slučky</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-sky-400 shrink-0 inline" />
                    <span>Pomoc s vybavením dotácie SIEA</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-sky-400 shrink-0 inline" />
                    <span>Termovízia hot-spotov FLIR</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckIcon className="w-4 h-4 text-sky-400 shrink-0 inline" />
                    <span>Okamžité odstránenie závad</span>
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
            <span className="text-sky-300 text-xs font-semibold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Revízne a dotačné služby</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Revízie OPOS, diagnostika a dotácie
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Poskytujeme komplexné odborné prehliadky a skúšky (OPOS) pre fotovoltické zdroje aj kompletný servis štátnych príspevkov.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {parameterCards.map((card) => (
              <div
                key={card.id}
                className="bg-slate-900/60 border border-sky-400/20 hover:border-sky-400/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5 ${card.badgeColor}`}>
                      <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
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
                      Rozsah revíznych a dotačných prác:
                    </div>
                    {card.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckIcon className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{highlightZelenaDomacnostiam(feat)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href="#dopyt"
                    className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-center inline-flex items-center justify-center text-sm transition-colors cursor-pointer"
                  >
                    Objednať túto službu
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
            <span className="text-sky-300 text-xs font-semibold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Proces vybavenia</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ako prebieha revízia a pomoc s vybavením dotácie
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Rýchly postup merania a bezchybné podanie dokumentov na úrady i distribučné spoločnosti.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div key={step.step} className="bg-slate-950/60 border border-sky-400/20 hover:border-sky-400/45 transition-colors rounded-2xl p-6 relative">
                <div className="text-4xl font-black text-white mb-2">{step.step}</div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-sky-400/10 border border-sky-400/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-sky-300 font-bold text-base sm:text-lg">
                Východisková revízna správa v cene inštalácií na kľúč
              </div>
              <div className="text-slate-300 text-xs sm:text-sm">
                Pri dodávke fotovoltiky od Marvol s. r. o. máte kompletné merania a úradnú revíznu správu potrebnú pre distribúciu automaticky v cene.
              </div>
            </div>
            <a
              href="#dopyt"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Objednať revízneho technika
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-sky-300 text-xs font-semibold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko o revíziách fotovoltiky a dotáciách SIEA
            </h2>
            <p className="text-slate-400 text-sm">
              Máte otázky ku kolaudácii, dotačným podmienkam SIEA alebo periodickým lehotám? Radi vám poradíme.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 hover:border-sky-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`revizie-faq-btn-${idx}`}
                    aria-controls={`revizie-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-sky-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{highlightZelenaDomacnostiam(faq.q)}</span>
                    <span
                      className={`text-xl text-sky-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    id={`revizie-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`revizie-faq-btn-${idx}`}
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
              <span className="text-sky-300 text-xs font-semibold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
                <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Objednávka revízie &amp; dotácie</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Objednajte si úradnú revíziu alebo pomoc s vybavením dotácie SIEA
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Vyplňte formulár a náš revízny technik vás bude kontaktovať s termínom merania alebo bezplatným preverením dotačného nároku.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 font-bold shrink-0">
                    <PhoneIcon className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Priamy kontakt na revízneho technika § 24</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[48px] py-2 text-white font-bold hover:text-sky-300 transition-colors whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 font-bold shrink-0">
                    <MailIcon className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">E-mail pre revízie a dotačnú agendu</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] min-h-[48px] py-2 text-white font-bold hover:text-sky-300 transition-colors">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 font-bold shrink-0">
                    <BuildingOfficeIcon className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Sídlo spoločnosti</div>
                    <span className="text-white font-medium">{COMPANY_DETAILS.seat.fullAddress}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="font-semibold text-slate-300">Zákonná garancia revíznych správ:</div>
                <div>Revízne správy vyhotovujeme v plnom súlade s vyhláškou MPSVR SR č. 508/2009 Z. z. a normami STN EN 62446 a STN 33 2000-7-712.</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="elektro"
                source="page_sluzby_revizie_dotacie"
                title="Objednajte si úradnú revíziu alebo pomoc s vybavením dotácie SIEA"
                subtitle="Vyplňte formulár a náš revízny technik vás bude kontaktovať s termínom merania alebo preverením dotačného nároku."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>

      <RelatedServicesSection
        items={[
          {
            href: '/elektroinstalacie-revizie',
            badge: 'Vyhláška 508/2009 Z. z.',
            title: 'Elektroinštalácie & Revízie OPOS',
            description: 'Silnoprúdové elektroinštalácie, bleskozvody, rozvádzače a revízne správy ku kolaudácii.',
          },
          {
            href: '/sluzby/konzultacie-poradenstvo',
            badge: 'Energetický audit',
            title: 'Konzultácie a energetické poradenstvo',
            description: 'Analýza ročnej spotreby, prepočet návratnosti investície a posúdenie nároku na dotáciu SIEA.',
          },
          {
            href: '/fotovoltika-pre-domacnosti',
            badge: 'Zelená domácnostiam',
            title: 'Fotovoltika pre rodinné domy',
            description: 'Fotovoltika na kľúč s východiskovou revíznou správou v cene a pomocou s vybavením dotácie.',
          },
        ]}
      />
    </Layout>
  );
}
