import React, { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { SmartImage } from '@/components/SmartImage';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { SITE_URL, COMPANY_DETAILS } from '@/constants/company';
import { HomeIcon, BuildingOfficeIcon, SunIcon, PhoneIcon, BatteryIcon, BoltIcon } from '@/components/icons';
import { SERVICE_COLOR_STYLES } from '@/lib/serviceColors';

type FilterCategory = 'vsetko' | 'domy' | 'haly' | 'pozemne';

interface RealizationItem {
  id: string;
  category: Exclude<FilterCategory, 'vsetko'>;
  typeLabel: 'Rodinný dom' | 'Priemyselná hala' | 'Pozemná konštrukcia';
  image: string;
  alt: string;
}

const REALIZATIONS: RealizationItem[] = [
  {
    id: 'dom-30-panelov',
    category: 'domy',
    typeLabel: 'Rodinný dom',
    image: '/realizacie/realizacia-30-panelov.jpg',
    alt: 'Fotovoltické panely v radovom usporiadaní na šikmej streche rodinného domu',
  },
  {
    id: 'dom-kopce',
    category: 'domy',
    typeLabel: 'Rodinný dom',
    image: '/realizacie/realizacia-dom-kopce.jpg',
    alt: 'Rodinný dom s fotovoltickými panelmi na tmavej streche v podhorskom prostredí',
  },
  {
    id: 'dom-moderny',
    category: 'domy',
    typeLabel: 'Rodinný dom',
    image: '/realizacie/realizacia-moderny-dom.jpg',
    alt: 'Fotovoltická inštalácia na streche moderného rodinného domu',
  },
  {
    id: 'dom-zapad',
    category: 'domy',
    typeLabel: 'Rodinný dom',
    image: '/realizacie/realizacia-dom-zapad-slnka.jpg',
    alt: 'Strešná fotovoltika na rodinnom dome zachytená pri západe slnka',
  },
  {
    id: 'hala-dron-1',
    category: 'haly',
    typeLabel: 'Priemyselná hala',
    image: '/realizacie/realizacia-hala-dron-1.jpg',
    alt: 'Letecký záber rozsiahlej fotovoltickej elektrárne na plochej streche priemyselnej haly',
  },
  {
    id: 'hala-dron-2',
    category: 'haly',
    typeLabel: 'Priemyselná hala',
    image: '/realizacie/realizacia-hala-dron-2.jpg',
    alt: 'Pohľad z dronu na fotovoltické panely osadené na streche priemyselnej haly',
  },
  {
    id: 'pozemna-1',
    category: 'pozemne',
    typeLabel: 'Pozemná konštrukcia',
    image: '/realizacie/realizacia-pozemna-1.jpg',
    alt: 'Fotovoltické panely osadené na samostatnej pozemnej nosnej konštrukcii v teréne',
  },
  {
    id: 'pozemna-2',
    category: 'pozemne',
    typeLabel: 'Pozemná konštrukcia',
    image: '/realizacie/realizacia-pozemna-2.jpg',
    alt: 'Rad fotovoltických panelov na pozemnej konštrukcii orientovaný na južnú stranu',
  },
];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'vsetko', label: 'Všetko' },
  { id: 'domy', label: 'Rodinné domy' },
  { id: 'haly', label: 'Priemyselné haly' },
  { id: 'pozemne', label: 'Pozemné konštrukcie' },
];

export default function RealizaciePage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('vsetko');

  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Realizácie', href: '/realizacie' },
  ];

  const filteredItems =
    activeFilter === 'vsetko'
      ? REALIZATIONS
      : REALIZATIONS.filter((item) => item.category === activeFilter);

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
          name: 'Realizácie',
          item: `${SITE_URL}/realizacie`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/realizacie#webpage`,
      url: `${SITE_URL}/realizacie`,
      name: 'Realizácie fotovoltiky – domy a haly | Marvol s. r. o.',
      description:
        'Ukážky reálnych fotovoltických inštalácií Marvol s. r. o. na rodinných domoch, priemyselných halách a pozemných konštrukciách aj s porovnaním pred a po.',
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      inLanguage: 'sk-SK',
    },
  ];

  return (
    <Layout
      title="Realizácie fotovoltiky – domy a haly | Marvol s. r. o."
      description="Ukážky reálnych fotovoltických inštalácií Marvol s. r. o. na rodinných domoch, priemyselných halách a pozemných konštrukciách aj s porovnaním pred a po."
      canonicalPath="/realizacie"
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

      {/* Hero Header */}
      <section className="pt-8 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs sm:text-sm font-semibold">
              <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Ukážky našej práce z praxe</span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Naše realizácie
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Fotografie skutočných fotovoltických inštalácií na rodinných domoch, priemyselných halách a pozemných konštrukciách. Z dôvodu ochrany súkromia zákazníkov uvádzame len typ realizácie bez konkrétnych údajov o lokalite a klientoch.
            </p>
          </div>
        </div>
      </section>

      {/* Main Before / After Interactive Comparison Section */}
      <section aria-labelledby="pred-po-heading" className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-8 lg:p-10 space-y-6">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full inline-block">
                Porovnanie pred a po
              </span>
              <h2 id="pred-po-heading" className="text-2xl sm:text-3xl font-black text-white">
                Plochá strecha priemyselnej haly pred a po inštalácii fotovoltiky
              </h2>
              <p className="text-sm text-slate-300">
                Potiahnutím posuvníka porovnajte pôvodný stav strechy s dokončenou fotovoltickou elektrárňou.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <BeforeAfterSlider
                priority={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1024px"
                caption="Plochá strecha priemyselnej haly pred a po inštalácii fotovoltiky"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Realizations Gallery */}
      <section aria-labelledby="galeria-heading" className="py-16 sm:py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6">
            <div className="space-y-2 min-w-0">
              <h2 id="galeria-heading" className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Galéria inštalácií podľa typu objektu
              </h2>
              <p className="text-sm text-slate-300">
                Vyberte si kategóriu pre zobrazenie príslušných fotovoltických realizácií.
              </p>
            </div>

            {/* Category Filters */}
            <div
              role="group"
              aria-label="Filter realizácií podľa typu objektu"
              className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-2 w-full sm:max-w-md lg:w-auto lg:max-w-none lg:flex lg:flex-nowrap lg:items-center lg:justify-end lg:gap-2 lg:shrink-0 lg:ml-auto"
            >
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.id;
                const styles = f.id === 'haly' ? SERVICE_COLOR_STYLES.orange : SERVICE_COLOR_STYLES.amber;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border text-xs xl:text-[13px] font-semibold transition-colors min-h-[46px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                      f.id === 'vsetko'
                        ? isActive
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700 hover:text-white'
                        : isActive
                        ? `${styles.tabActive} font-bold`
                        : styles.tabInactive
                    }`}
                  >
                    {f.id === 'domy' && <HomeIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    {f.id === 'haly' && <BuildingOfficeIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />}
                    {f.id === 'pozemne' && <SunIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid with smooth filter transition */}
          <div
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in-panel"
          >
            {filteredItems.map((item) => {
              const isIndustrial = item.category === 'haly';
              const styles = isIndustrial ? SERVICE_COLOR_STYLES.orange : SERVICE_COLOR_STYLES.amber;
              const ItemIcon =
                item.category === 'haly'
                  ? BuildingOfficeIcon
                  : item.category === 'domy'
                  ? HomeIcon
                  : SunIcon;
              return (
                <article
                  key={item.id}
                  className={`bg-slate-950/90 border ${styles.cardBorder} rounded-2xl p-4 flex flex-col space-y-3 transition-colors group`}
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900">
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1 pt-0.5">
                    <h3 className={`text-base sm:text-lg font-bold text-white ${styles.groupHoverText} transition-colors inline-flex items-center gap-2`}>
                      <ItemIcon className={`w-4 h-4 ${styles.icon} shrink-0`} />
                      <span>{item.typeLabel}</span>
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internal Linking to Core Services */}
      <section className="py-12 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-white">Súvisiace služby a riešenia</h2>
            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <Link
                href="/fotovoltika-pre-domacnosti"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-amber-400/20 hover:border-amber-400/50 text-slate-200 hover:text-amber-300 transition-colors"
              >
                <HomeIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Fotovoltika pre domácnosti →</span>
              </Link>
              <Link
                href="/fotovoltika-pre-firmy"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-orange-400/20 hover:border-orange-400/50 text-slate-200 hover:text-orange-300 transition-colors"
              >
                <BuildingOfficeIcon className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Fotovoltika pre firmy →</span>
              </Link>
              <Link
                href="/bateriove-uloziska-bess"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-emerald-400/20 hover:border-emerald-400/50 text-slate-200 hover:text-emerald-300 transition-colors"
              >
                <BatteryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Batériové úložiská BESS →</span>
              </Link>
              <Link
                href="/elektroinstalacie-revizie"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-sky-400/20 hover:border-sky-400/50 text-slate-200 hover:text-sky-300 transition-colors"
              >
                <BoltIcon className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Elektroinštalácie &amp; Revízie →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Zaujala vás niektorá z realizácií?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Spočítajte si orientačnú úsporu v kalkulačke alebo si dohodnite nezáväznú obhliadku vašej strechy či pozemku.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <Link
                href="/#kalkulacka"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
              >
                Kalkulačka úspory
              </Link>
              <a
                href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors whitespace-nowrap"
              >
                <PhoneIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_DETAILS.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
