import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { Check, FileText, Bolt, Shield, BuildingOffice, Phone, Mail, ClipboardIcon as Clipboard, ChevronDown } from '@/components/icons';

export default function ElektroinstalacieRevizie() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Elektroinštalácie & Revízie', href: '/elektroinstalacie-revizie' },
  ];

  const serviceCategories = [
    {
      id: 'silnoprud',
      title: 'Silnoprúdové elektroinštalácie',
      badge: 'Domy & Priemysel',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description: 'Komplexné silnoprúdové rozvody pre novostavby rodinných domov, rekonštrukcie bytov, polyfunkčné objekty, výrobné haly a priemyselné areály.',
      features: [
        'Káblové trasy, rozvody zásuviek, svetelných okruhov a spotrebičov',
        'Napájanie technológií, vzduchotechniky, chladenia a HVAC',
        'Priemyselné rozvody v káblových žľaboch a podlahových kanáloch',
        'Prípojky nízkeho napätia (NN) od uličnej skrine po elektromerový rozvádzač',
        'Prepojovanie záložných generátorov a automatických prepínačov sietí (ATS)',
        '100 % súlad s STN 33 2000 a požiarnymi predpismi',
      ],
    },
    {
      id: 'rozvadzace',
      title: 'Výroba a montáž rozvádzačov',
      badge: 'Certifikovaná výroba',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description: 'Návrh, kusová certifikovaná výroba a zapojenie domových, priemyselných a špecializovaných fotovoltických DC/AC rozvádzačov podľa projektu.',
      features: [
        'Kusové overenie, typové skúšky a vystavenie vyhlásenia o zhode (CE)',
        'Výroba fotovoltických DC stringových a AC prepäťových rozvádzačov',
        'Priemyselné podlahové i nástenné rozvádzačové skrine s krytím až IP66',
        'Osadenie prémiových prístrojov (Eaton, Schneider Electric, Noark, OEZ)',
        'Prehľadné laserové označenie svoriek, vodičov a schéma skutočného vyhotovenia',
        'Kompenzácia účinníka a ochrana proti preťaženiu',
      ],
    },
    {
      id: 'bleskozvody',
      title: 'Bleskozvody a uzemňovacie sústavy',
      badge: 'STN EN 62305',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description: 'Ochrana objektov pred priamym úderom blesku a prepätím. Realizácia klasických i aktívnych bleskozvodov s precíznym meraním zemného odporu.',
      features: [
        'Návrh vonkajšieho systému ochrany pred bleskom (LPS triedy I až IV)',
        'Montáž zachytávacej sústavy, zvodov, skúšobných svoriek a uzemnenia',
        'Uzemňovacie sústavy základovým zemničom alebo obvodovým pásom FeZn',
        'Vnútorná ochrana proti prepätiu – SPD stupne T1, T2 a T3',
        'Presné meranie zemného odporu kalibrovaným prístrojom (do 10 Ω)',
        'Nevyhnutný doklad ku kolaudácii a poisteniu nehnuteľnosti',
      ],
    },
    {
      id: 'opos-revizie',
      title: 'Odborné prehliadky a skúšky (OPOS)',
      badge: 'Vyhláška 508/2009 Z. z.',
      badgeColor: 'border-sky-400/30 text-sky-300 bg-sky-400/10',
      description: 'Inštalácie vykonávame na základe oprávnenia a na odborné prehliadky a skúšky (§ 24) máme určeného človeka. Vystavujeme revízne správy pre stavebné úrady, distribúciu (SSD/ZSD/VSD), poisťovne a inšpektorát práce.',
      features: [
        'Východiskové revízie potrebné ku kolaudácii rodinných domov a hál',
        'Periodické pravidelné revízie elektrických zariadení a bleskozvodov',
        'Špecializované revízie fotovoltických elektrární a batériových úložísk',
        'Meranie impedancie poruchovej slučky, izolačných odporov a prúdových chráničov',
        'Kontrola termokamerou (termovízia spojov a oteplenia v rozvádzačoch)',
        'Odstránenie zistených závad a promptné vystavenie platnej revíznej správy',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Čo je to revízna správa (OPOS) a prečo je zo zákona povinná?',
      a: 'Revízna správa (Odborná prehliadka a odborná skúška - OPOS) je oficiálny technický a právny dokument vypracovaný určenou osobou s oprávnením podľa vyhlášky MPSVR SR č. 508/2009 Z. z. (§ 24). Dokladuje, že elektrická inštalácia alebo bleskozvod je bezpečný pre život a majetok a spĺňa všetky normy STN. Je zákonnou podmienkou ku kolaudácii každej stavby, pripojenia do distribučnej siete aj pre plnenie poistnej udalosti v poisťovni.',
    },
    {
      q: 'Aké revízne správy potrebujem ku kolaudácii novostavby rodinného domu?',
      a: 'Ku kolaudácii rodinného domu sú štandardne potrebné 3 východiskové revízne správy: 1. Východisková revízna správa elektrickej prípojky (od uličného stĺpa / rozvodu po elektromer), 2. Východisková revízna správa vnútornej elektroinštalácie domu vrátane rozvádzača, 3. Východisková revízna správa bleskozvodu a uzemnenia. Pokiaľ máte na dome fotovoltiku alebo batériové úložisko, je potrebná aj revízia tohto vyhradeného technického zariadenia. Všetky tieto správy pre vás vystaví tím Marvol s. r. o.',
    },
    {
      q: 'Ako často sa musia vykonávať pravidelné (periodické) revízie elektroinštalácií a bleskozvodov?',
      a: 'Pre rodinné domy je odporúčaná lehota revízie elektroinštalácie a bleskozvodu každých 4 až 5 rokov (alebo pri zmene majiteľa / rekonštrukcii). Pre podniky, firmy, školy a verejné budovy sú lehoty striktne dané vyhláškou 508/2009 Z. z. podľa vonkajších vplyvov: bežné priestory každých 5 rokov, vlhké a mokré priestory každé 3 roky, prašné priestory s nebezpečenstvom požiaru každé 2 roky a priestory s nebezpečenstvom výbuchu každý 1 rok. Bleskozvody sa štandardne revidujú každé 2 až 4 roky.',
    },
    {
      q: 'Je revízna správa potrebná aj pri inštalácii fotovoltiky a batériového úložiska?',
      a: 'Áno, jednoznačne. Distribučné spoločnosti (SSD, ZSD, VSD) nepovolia trvalú prevádzku ani nevymenia elektromer za 4-kvadrantný bez predloženia platnej východiskovej revíznej správy fotovoltickej elektrárne. Revízia overuje správne dimenzovanie DC káblov, funkčnosť prepäťových ochrán, správne uzemnenie nosných konštrukcií a impedanciu slučky striedača.',
    },
    {
      q: 'Ako dlho trvá vykonanie revízie a vystavenie revíznej správy?',
      a: 'Fyzické meranie na mieste rodinného domu trvá zvyčajne 2 až 4 hodiny v závislosti od počtu okruhov a rozlohy. Vyhodnotenie nameraných hodnôt, spracovanie technickej dokumentácie a vystavenie úradnej revíznej správy s pečiatkou revízneho technika odovzdávame zákazníkovi štandardne do 3 až 5 pracovných dní, v expresnom režime aj do 24–48 hodín.',
    },
    {
      q: 'Vykonávate aj opravy a odstránenie zistených chýb po neúspešnej revízii?',
      a: 'Áno. Na rozdiel od nezávislých revízakov, ktorí vám iba odovzdajú zoznam nedostatkov, naša spoločnosť Marvol s. r. o. disponuje tímom elektroinštalatérov. Všetky zistené závady (nesprávne istenie, chýbajúce pospájanie, vysoký zemný odpor bleskozvodu) dokážeme na mieste alebo obratom odborne odstrániť a vydať kladnú revíznu správu.',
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
          name: 'Elektroinštalácie & Revízie',
          item: `${SITE_URL}/elektroinstalacie-revizie`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/elektroinstalacie-revizie#service`,
      name: 'Elektroinštalácie a revízie OPOS',
      serviceType: 'Elektromontážne práce a revízne správy',
      description:
        'Silnoprúdové a slaboprúdové rozvody, bleskozvody, výroba rozvádzačov a vydanie odbornej revíznej správy (OPOS) podľa vyhlášky č. 508/2009 Z. z.',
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
      title="Elektroinštalácie, bleskozvody a revízie | Marvol s. r. o."
      description="Profesionálne elektroinštalácie, výroba rozvádzačov, montáž bleskozvodov a certifikované revízne správy (EZ) pre domy aj firmy. Rýchlo a v súlade s normami."
      canonicalPath="/elektroinstalacie-revizie"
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
              {/* Decree Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-300 text-xs sm:text-sm font-bold tracking-wide">
                <Bolt className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Vyhláška MPSVR SR č. 508/2009 Z. z. &amp; STN normy</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Elektroinštalácie, bleskozvody <br className="hidden sm:block" />
                &amp; úradné revízie OPOS
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Zabezpečujeme profesionálne silnoprúdové a slaboprúdové elektromontážne práce, kusovú výrobu certifikovaných rozvádzačov s atestom a vydanie <strong className="text-white">východiskových aj periodických revíznych správ</strong> platných pre kolaudáciu, poisťovne a distribučné spoločnosti.
              </p>

              {/* Quick Spec Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 ">
                  <div className="text-white font-black text-xl sm:text-2xl">§ 24</div>
                  <div className="text-slate-400 text-xs mt-0.5">Oprávnenie a určený človek</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 ">
                  <div className="text-white font-black text-xl sm:text-2xl">CE & Atest</div>
                  <div className="text-slate-400 text-xs mt-0.5">Výroba rozvádzačov na kľúč</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 col-span-2 sm:col-span-1">
                  <div className="text-white font-black text-xl sm:text-2xl">100 % Platnosť</div>
                  <div className="text-slate-300 text-xs mt-0.5">Pre kolaudáciu a úrady</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#sluzby-elektro"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer"
                >
                  Prehľad elektro služieb
                </a>
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 text-center transition-colors cursor-pointer"
                >
                  Objednať revíziu / inštaláciu
                </a>
              </div>
            </div>

            {/* Visual Value Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-sky-400/25 bg-slate-900">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/detail-rozvadzac.jpg"
                    alt="Detail zapojenia elektrického rozvádzača s ističmi a prepäťovou ochranou"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-sky-400/40 text-sky-300 font-semibold text-xs flex items-center gap-1.5">
                    <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Zapojenie rozvádzača podľa STN</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-sky-400/40 text-sky-300 font-bold text-xs rounded-full">
                    § 24 OPOS
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/95 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white text-sm">Rozvádzače &amp; revízne merania</span>
                      <span className="text-sky-300 font-bold">100 % Kolaudácia</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Precízne zapojenie podľa STN noriem, kalibrované merania a okamžité odstránenie závad.
                    </p>
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 inline-block" />
                    <span>Východiskové aj periodické správy</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 inline-block" />
                    <span>Meranie bleskozvodov a zemnenia</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 inline-block" />
                    <span>Termovízna kontrola spojov FLIR</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 inline-block" />
                    <span>Platnosť pre SSD, ZSD aj VSD</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Service Offerings Grid */}
      <section id="sluzby-elektro" className="py-20 bg-slate-950 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sky-300 text-xs font-bold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Komplexné portfólio</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Elektromontážne práce a revízne služby
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Riešime projekty od rodinných domov a bytov až po priemyselné areály, trafostanice a fotovoltické elektrárne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceCategories.map((service) => (
              <div
                key={service.id}
                className="bg-slate-900/60 border border-sky-400/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-sky-400/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5 ${service.badgeColor}`}>
                      <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>{service.badge}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight mb-2">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 mb-8 pt-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Rozsah činností:
                    </div>
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-sky-400 shrink-0 inline-block" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href="#dopyt"
                    className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-center flex items-center justify-center text-sm transition-colors cursor-pointer"
                  >
                    Dopytovať túto službu
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legislation & Standards Section */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sky-300 text-xs font-bold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Právne garancie</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Legislatíva & Bezpečnostné normy STN
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Elektrina neodpúšťa chyby. Každý spoj, istič aj bleskozvod musí spĺňať striktné slovenské a európske technické normy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-950 border border-sky-400/20 hover:border-sky-400/50 transition-colors rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
                <FileText className="w-6 h-6 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Vyhláška č. 508/2009 Z. z.</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Základný predpis na zaistenie bezpečnosti a ochrany zdravia pri práci a bezpečnosti technických zariadení elektrických. Garantuje platnosť správ pre inšpektoráty a kolaudáciu.
              </p>
            </div>

            <div className="bg-slate-950 border border-sky-400/20 hover:border-sky-400/50 transition-colors rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
                <Bolt className="w-6 h-6 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Súbor noriem STN 33 2000</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Striktné pravidlá pre navrhovanie, kladenie káblov, dimenzovanie ističov, prúdových chráničov a ochranu pred úrazom elektrickým prúdom v obytných i priemyselných budovách.
              </p>
            </div>

            <div className="bg-slate-950 border border-sky-400/20 hover:border-sky-400/50 transition-colors rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
                <Shield className="w-6 h-6 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Norma STN EN 62305</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Riziková analýza a pravidlá ochrany pred bleskom (LPS). Zahŕňa zónový koncept bleskovej ochrany (LPZ), koordináciu zvodičov prepätia a ochranu fotovoltických stringov.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-sky-300 text-xs font-bold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
              <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko o elektroinštaláciách a revíznych správach
            </h2>
            <p className="text-slate-400 text-sm">
              Máte špecifické požiadavky na termín revízie alebo výrobu rozvádzača? Ozvite sa nám.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 hover:border-sky-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`elektro-faq-btn-${idx}`}
                    aria-controls={`elektro-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-sky-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-sky-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id={`elektro-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`elektro-faq-btn-${idx}`}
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

      {/* Lead Form Consultation Section */}
      <section id="dopyt" className="py-20 bg-slate-900 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-sky-300 text-xs font-bold px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 inline-flex items-center gap-1.5">
                <Bolt className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Objednávka elektro prác &amp; revízií</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Objednajte si odbornú revíziu alebo elektromontáž
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Potrebujete revíznu správu ku kolaudácii, periodickú prehliadku firmy, montáž bleskozvodu alebo vlastný rozvádzač? Pripravíme vám nezáväznú cenovú ponuku s garanciou rýchleho termínu.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
                    <Phone className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Priamy kontakt na technika</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-sky-300 whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
                    <Mail className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">E-mail pre projektovú dokumentáciu</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-sky-300">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
                    <Clipboard className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Odborná spôsobilosť (§ 24)</div>
                    <span className="text-white font-medium">Inštalácie vykonávame na základe oprávnenia a máme na to určeného človeka</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold">
                  <Link href="/realizacie" className="text-amber-400 hover:text-amber-300 transition-colors">
                    Pozrieť naše realizácie →
                  </Link>
                  <Link href="/sluzby/protipoziarna-ochrana-bezpecne-napatie" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-sky-300 transition-colors">
                    <Shield className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Protipožiarna ochrana &amp; DC →</span>
                  </Link>
                  <Link href="/sluzby/revizie-dotacie" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-sky-300 transition-colors">
                    <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Revízie &amp; dotácie SIEA →</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LeadForm
                initialService="elektro"
                source="page_elektro_revizie"
                title="Dopyt na elektroinštalácie & revízie"
                subtitle="Zadajte podrobnosti (napr. typ objektu, kolaudácia, počet okruhov) a do 48 hodín vám pošleme termín a kalkuláciu."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
