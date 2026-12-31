import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { LeadForm } from '@/components/LeadForm';
import { SmartImage } from '@/components/SmartImage';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';
import { Check, Sun, Bolt, Battery, Phone, Mail, BuildingOffice, ChevronDown, Home, FileText } from '@/components/icons';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

export default function FotovoltikaPreDomacnosti() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Fotovoltika pre domácnosti', href: '/fotovoltika-pre-domacnosti' },
  ];

  const faqs = [
    {
      q: 'Akú vysokú dotáciu môžem získať na fotovoltiku pre rodinný dom?',
      a: 'Z národného projektu Zelená domácnostiam II (SIEA) môžete získať štátny príspevok v základnej sadzbe 500 € na 1 kW inštalovaného výkonu (podporovaný výkon max. 2 kW, teda do 1 000 €). Pri splnení podmienok zvýhodnenia +15 % (oblasť riadenia kvality ovzdušia alebo ukončenie kúrenia tuhým palivom) je sadzba 575 €/kW, teda do 1 150 €, vždy najviac 50 % oprávnených výdavkov. Pre nízkopríjmové domácnosti v programe Zelená solidarita predstavuje podpora až do 90 % oprávnených výdavkov. Marvol vám pomôže s vybavením dotácie; registráciu a rezerváciu prostriedkov podáva domácnosť v systéme SIEA a príspevok SIEA vypláca priamo na jej účet.',
    },
    {
      q: 'Ako dlho trvá inštalácia fotovoltickej elektrárne pre rodinný dom?',
      a: 'Samotná fyzická montáž panelov na strechu, inštalácia striedača, batérie a elektroinštalačné prepojenie trvá našim technikom obvykle 1 až 2 pracovné dni. Celý proces vrátane vstupnej obhliadky, schválenia žiadosti u distribučnej spoločnosti (SSD, ZSD alebo VSD), pomoci s vybavením dotácie SIEA a oficiálnej revízie trvá štandardne 3 až 5 týždňov.',
    },
    {
      q: 'Čo sa stane s prebytočnou vyrobenou elektrinou počas slnečných dní?',
      a: 'Pokiaľ máte hybridný systém s batériou (LiFePO4), prebytočná energia sa ukladá do vlastného úložiska, odkiaľ ju čerpáte večer a v noci. Pokiaľ je batéria plne nabitá, prebytky môžete posielať do distribučnej siete v rámci služby Virtuálna batéria (od vášho dodávateľa elektriny) alebo ich využiť na ohrev vody v bojleri či nabíjanie elektromobilu.',
    },
    {
      q: 'Funguje fotovoltika aj v zime, pri zamračenej oblohe alebo snežení?',
      a: 'Áno. Monokryštalické fotovoltické panely využívajú difúzne denné svetlo a vyrábajú elektrinu aj pri zamračenom počasí či miernom daždi. Výroba v zime je nižšia kvôli kratšiemu slnečnému svitu a nižšej trajektórii slnka (cca 20–25 % letného výkonu), systém však stále pomáha kryť stálu spotrebu domu (chladnička, router, osvetlenie).',
    },
    {
      q: 'Aká je životnosť fotovoltických panelov, meniča a batérií?',
      a: 'Dodávané fotovoltické panely majú lineárnu garanciu výkonu 25 rokov od výrobcu. Hybridné meniče majú bežnú životnosť 12–15 rokov s možnosťou predĺženej záruky na 10 rokov. Batérie s chémiou LiFePO4 zvládnu viac ako 6 000 nabíjacích cyklov, čo pri bežnom dennom cyklovaní predstavuje životnosť 16 až 20 rokov.',
    },
    {
      q: 'Vybaví Marvol s. r. o. celú komunikáciu s distribučnou spoločnosťou a pomôže s vybavením dotácie?',
      a: 'Áno. Pripravíme žiadosť o pripojenie do distribučnej sústavy (SSD, ZSD, VSD), vypracujeme dokumentáciu skutočného vyhotovenia a vydáme revíznu správu (OPOS). Marvol vám pomôže s vybavením dotácie; registráciu a rezerváciu prostriedkov podáva domácnosť v systéme SIEA.',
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
          name: 'Fotovoltika pre domácnosti',
          item: `${SITE_URL}/fotovoltika-pre-domacnosti`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/fotovoltika-pre-domacnosti#service`,
      name: 'Fotovoltika pre rodinné domy',
      serviceType: 'Inštalácia fotovoltických systémov pre domácnosti',
      description:
        'Dodanie a montáž fotovoltických elektrární pre rodinné domy s pomocou s vybavením dotácie Zelená domácnostiam v schéme SIEA (do 1 000 €, so zvýhodnením do 1 150 €, Solidarita až do 90 %).',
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
      title="Fotovoltika pre rodinné domy | Dotácia SIEA | Marvol"
      description="Fotovoltika pre rodinné domy od projektu po revíziu. Získajte štátnu dotáciu SIEA do 1 000 € (so zvýhodnením do 1 150 €) a znížte ročné účty za elektrinu."
      canonicalPath="/fotovoltika-pre-domacnosti"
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
              {/* Service & Subsidy Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold tracking-wide">
                <Home className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Štátna dotácia <span className="text-emerald-400">Zelená domácnostiam</span> do 1 000 € (so zvýhodnením do 1 150 €)</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Fotovoltika pre rodinné domy
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Znížte účty za elektrinu až o <strong className="text-white">80 %</strong>, zabezpečte si energetickú sebestačnosť pri výpadkoch a využite štátnu podporu <span className="text-emerald-400">Zelená domácnostiam</span>. Zabezpečíme obhliadku, projekt, montáž, revíziu, zapojenie do distribučnej siete aj pomoc s vybavením dotácie.
              </p>

              {/* Quick Trust Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 ">
                  <div className="text-white font-black text-xl sm:text-2xl">1–2 dni</div>
                  <div className="text-slate-400 text-xs mt-0.5">Rýchla čistá montáž</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 ">
                  <div className="text-white font-black text-xl sm:text-2xl">SIEA</div>
                  <div className="text-slate-400 text-xs mt-0.5">Pomoc s vybavením dotácie bez chýb</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3  col-span-2 sm:col-span-1">
                  <div className="text-white font-black text-xl sm:text-2xl">25 rokov</div>
                  <div className="text-slate-400 text-xs mt-0.5">Garancia výkonu panelov</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#dopyt"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-center transition-colors cursor-pointer"
                >
                  Požiadať o nezáväznú kalkuláciu
                </a>
              </div>
            </div>

            {/* Hero Visual Card with Illustrative Photo */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-amber-400/25 bg-slate-900">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src="/realizacie/realizacia-dom-kopce.jpg"
                    alt="Fotovoltické panely nainštalované na streche rodinného domu v podhorskom prostredí"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority={true}
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 z-10 pointer-events-none" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-slate-950/90 border border-amber-400/40 text-amber-300 font-semibold text-xs flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Inštalácia rodinného domu</span>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-slate-950/90 border border-amber-400/40 text-amber-300 font-bold text-xs rounded-full">
                    Marvol Štandard
                  </div>
                </div>

                {/* Quick Quality Matrix */}
                <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 bg-slate-900 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 inline-block" />
                    <span>Overené fotovoltické panely</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 inline-block" />
                    <span>Dotácia až {COMPANY_DETAILS.subsidies.maxHomeSubsidy}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 inline-block" />
                    <span>Záruka na montáž 5 rokov</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 inline-block" />
                    <span>Slovenská appka v mobile</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* Technical Specifications & Hardware Quality */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-300 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Prémiové technológie</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Komponenty s overenou 25-ročnou životnosťou
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Pre rodinné domy volíme komponenty overených výrobcov s dostupným servisom a dlhodobou zárukou na výkon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tech 1 */}
            <div className="bg-slate-950 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-400">
                <Sun className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-xl font-black text-white">Monokryštalické fotovoltické panely</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Inštalujeme monokryštalické panely z rebríčka BloombergNEF Tier 1 (napr. AIKO, JA Solar, Jinko, LONGi, Trina) s účinnosťou nad 22 % a dobrým výkonom aj pri difúznom svetle alebo zamračenej oblohe.
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 pt-2">
                <li>• 12 až 25 rokov produktová záruka výrobcu</li>
                <li>• 25 rokov lineárna garancia výkonu</li>
                <li>• Celočierne prevedenie Full-Black</li>
              </ul>
            </div>

            {/* Tech 2 */}
            <div className="bg-slate-950 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-400">
                <Bolt className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-xl font-black text-white">Trojfázové hybridné striedače</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Používame trojfázové hybridné meniče s asymetrickým riadením fáz. Keď na jednej fáze zapnete výkonný spotrebič, striedač nasmeruje vyrobenú energiu presne tam, kde vzniká spotreba.
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 pt-2">
                <li>• Záložný výstup UPS / EPS s prepnutím do 20 ms</li>
                <li>• Integrovaná prepäťová ochrana DC aj AC typu II</li>
                <li>• Mobilná aplikácia pre iOS aj Android</li>
              </ul>
            </div>

            {/* Tech 3 */}
            <div className="bg-slate-950 border border-emerald-400/20 hover:border-emerald-400/45 transition-colors rounded-2xl p-6 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center text-emerald-400">
                <Battery className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-black text-white">Bezpečné LiFePO4 batérie</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Lítium-železo-fosfátová chémia (LiFePO4) je celosvetovo považovaná za najbezpečnejšiu technológiu pre domáce úložiská. Netrpí rizikom samovznietenia ani tepelného úniku a ponúka viac ako 6 000 plných nabíjacích cyklov pri 90 % DoD.
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 pt-2">
                <li>• Životnosť 16 až 20 rokov pri dennom cyklovaní</li>
                <li>• Modulárne rozširovanie kapacity od 5 kWh do 20+ kWh</li>
                <li>• Nehorľavé články s pokročilým BMS riadením</li>
              </ul>
            </div>
          </div>

          {/* Real Showcase Visual: Hybrid Inverter & LiFePO4 Storage */}
          <div className="mt-14 rounded-3xl overflow-hidden border border-slate-800 bg-slate-950/70 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative group rounded-2xl overflow-hidden border border-slate-800">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <SmartImage
                    src="/realizacie/bess-striedac.jpg"
                    alt="Hybridný striedač a batériové úložisko zapojené v technickej miestnosti"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-slate-950/90 border border-amber-400/40 text-amber-300 font-medium text-xs inline-flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Inštalácia striedača a úložiska</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <span className="text-amber-300 text-xs font-bold px-2.5 py-1 rounded bg-amber-400/10 border border-amber-400/30">
                  Čistá inštalácia
                </span>
                <h3 className="text-2xl font-black text-white">
                  Kompaktné zapojenie do každej technickej miestnosti
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Žiadne visiace káble ani neporiadok. Všetku kabeláž vedieme v ochranných lištách a rúrkach, osádzame certifikovaný rozvádzač s prepäťovými ochranami a modulárne batériové úložisko, ktoré viete kedykoľvek v budúcnosti navýšiť.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    Ochrana pred blackoutom (UPS)
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    Wi-Fi & LAN cloud monitoring
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    Tichá pasívna prevádzka
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidy Process */}
      <section className="py-20 bg-slate-950 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-emerald-400 text-xs font-bold px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20">
              Pomôžeme vám s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ako prebieha inštalácia a pomoc s vybavením dotácie?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Pomôžeme vám s vybavením dotácie <span className="text-emerald-400">Zelená domácnostiam</span>. Pripravíme technické podklady, revíznu správu a doklady k žiadosti. Registráciu, rezerváciu prostriedkov aj úplnú žiadosť podáva domácnosť; príspevok SIEA vypláca priamo na jej účet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-900/60 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-white mb-2">1</div>
              <h3 className="text-lg font-bold text-white mb-2">Bezplatná obhliadka</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Náš technik zameria strechu, preverí orientáciu a stav elektroinštalácie a navrhne optimálny výkon pre vašu spotrebu.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-white mb-2">2</div>
              <h3 className="text-lg font-bold text-white mb-2">Projekt a vybavenie dotácie</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Pripravíme technickú dokumentáciu pre distribúciu (SSD/ZSD/VSD) a doklady k žiadosti, aby domácnosť mohla podať registráciu a rezerváciu prostriedkov v systéme SIEA.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-white mb-2">3</div>
              <h3 className="text-lg font-bold text-white mb-2">Montáž za 1–2 dni</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Naši montážnici osadia panely, zapoja hybridný striedač, batériu a bezpečnostné ochrany bez poškodenia strešnej krytiny.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-amber-400/20 hover:border-amber-400/45 transition-colors rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-white mb-2">4</div>
              <h3 className="text-lg font-bold text-white mb-2">Odovzdanie a revízia</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Dielo odovzdáme podpísaním preberacieho protokolu, nainštalujeme aplikáciu zariadenia a zaškolíme vás. Následne prebehne revízia a odovzdanie podkladov distribučnej spoločnosti.
              </p>
            </div>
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
              className="min-h-[48px] px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm rounded-xl transition-colors shrink-0 cursor-pointer inline-flex items-center justify-center"
            >
              Overiť nárok na dotáciu
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-900 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-amber-300 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Často kladené otázky</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Všetko, čo potrebujete vedieť o domácej fotovoltike
            </h2>
            <p className="text-slate-400 text-sm">
              Máte ďalšie otázky? Náš technický tím vám rád odpovie počas bezplatnej konzultácie.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 hover:border-amber-400/40 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    id={`dom-faq-btn-${idx}`}
                    aria-controls={`dom-faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-amber-300 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{highlightZelenaDomacnostiam(faq.q)}</span>
                    <ChevronDown className={`w-5 h-5 text-amber-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id={`dom-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`dom-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className={`${isOpen ? 'block' : 'hidden'} px-5 pb-5 text-slate-300 text-sm leading-relaxed pt-2`}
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
      <section id="dopyt" className="py-20 bg-slate-950 scroll-mt-32 sm:scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-amber-300 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 inline-flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Bezplatný návrh &amp; kalkulácia</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Získajte nezáväznú cenovú ponuku do 48 hodín
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Pošlite nám krátky dopyt. Náš technik posúdi vašu lokalitu, vypočíta optimálny výkon fotovoltiky a pripraví kalkuláciu so započítaním štátnej dotácie.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Phone className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Priamy telefonický kontakt</div>
                    <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-amber-400 whitespace-nowrap">
                      {COMPANY_DETAILS.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Mail className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">E-mailové poradenstvo</div>
                    <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="inline-flex items-center min-h-[44px] text-white font-bold hover:text-amber-400">
                      {COMPANY_DETAILS.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                    <BuildingOffice className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Sídlo spoločnosti</div>
                    <span className="text-white font-medium">{COMPANY_DETAILS.seat.fullAddress}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold">
                  <Link href="/realizacie" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-amber-300 transition-colors">
                    <Home className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Pozrieť naše realizácie →</span>
                  </Link>
                  <Link href="/bateriove-uloziska-bess" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-300 transition-colors">
                    <Battery className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Batériové úložiská BESS →</span>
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
                initialService="fotovoltika-dom"
                source="page_fotovoltika_dom"
                title="Dopyt na rodinnú fotovoltiku"
                subtitle="Vyplňte údaje nižšie a náš certifikovaný technik vás bude kontaktovať s bezplatným návrhom."
                showLocationField={true}
              />
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
