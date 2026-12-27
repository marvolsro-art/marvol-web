import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  HomeIcon,
  BuildingOfficeIcon,
  SunIcon,
} from '@/components/icons';
import { SERVICE_COLOR_STYLES } from '@/lib/serviceColors';

interface ReferenceProject {
  type: 'domacnost' | 'hala' | 'pozemna';
  category: 'Rodinný dom' | 'Priemyselná hala' | 'Pozemná konštrukcia';
  image: string;
  alt: string;
}

export const ReferencesSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'domacnost' | 'hala' | 'pozemna'>('all');

  const projects: ReferenceProject[] = [
    {
      type: 'domacnost',
      category: 'Rodinný dom',
      image: '/realizacie/realizacia-dom-kopce.jpg',
      alt: 'Fotovoltické panely nainštalované na šikmej streche rodinného domu',
    },
    {
      type: 'hala',
      category: 'Priemyselná hala',
      image: '/realizacie/realizacia-hala-dron-2.jpg',
      alt: 'Letecký pohľad na fotovoltickú elektráreň na streche priemyselnej haly',
    },
    {
      type: 'domacnost',
      category: 'Rodinný dom',
      image: '/realizacie/realizacia-30-panelov.jpg',
      alt: 'Strešná fotovoltická inštalácia s radmi panelov na rodinnom dome',
    },
    {
      type: 'hala',
      category: 'Priemyselná hala',
      image: '/realizacie/realizacia-hala-dron-1.jpg',
      alt: 'Rozsiahla fotovoltická inštalácia na plochej streche priemyselnej haly z dronu',
    },
    {
      type: 'domacnost',
      category: 'Rodinný dom',
      image: '/realizacie/realizacia-dom-zapad-slnka.jpg',
      alt: 'Fotovoltika na streche rodinného domu pri západe slnka',
    },
    {
      type: 'pozemna',
      category: 'Pozemná konštrukcia',
      image: '/realizacie/realizacia-pozemna-2.jpg',
      alt: 'Fotovoltické panely osadené na samostatnej pozemnej nosnej konštrukcii',
    },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter((p) => p.type === filter);

  return (
    <section
      id="referencie"
      aria-labelledby="realizacie-heading"
      className="py-14 sm:py-18 bg-slate-900 text-white relative scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header + Filter Controls (no eyebrow pill; alternates with centered Calculator & Process) */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6 mb-10">
          <div className="max-w-xl space-y-2.5 text-left min-w-0">
            <h2 id="realizacie-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Ukážky našich realizácií
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Fotografie reálnych inštalácií na rodinných domoch, priemyselných halách a pozemných konštrukciách.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter realizácií podľa typu objektu"
            className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-2 w-full sm:max-w-md lg:w-auto lg:max-w-none lg:flex lg:flex-nowrap lg:items-center lg:justify-end lg:gap-2 lg:shrink-0 lg:ml-auto"
          >
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border text-xs xl:text-[13px] font-semibold transition-colors min-h-[46px] inline-flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                filter === 'all'
                  ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Všetko
            </button>
            <button
              type="button"
              aria-pressed={filter === 'domacnost'}
              onClick={() => setFilter('domacnost')}
              className={`px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border text-xs xl:text-[13px] font-semibold transition-colors min-h-[46px] inline-flex items-center gap-1.5 justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                filter === 'domacnost'
                  ? `${SERVICE_COLOR_STYLES.amber.tabActive} font-bold`
                  : SERVICE_COLOR_STYLES.amber.tabInactive
              }`}
            >
              <HomeIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Rodinné domy</span>
            </button>
            <button
              type="button"
              aria-pressed={filter === 'hala'}
              onClick={() => setFilter('hala')}
              className={`px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border text-xs xl:text-[13px] font-semibold transition-colors min-h-[46px] inline-flex items-center gap-1.5 justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                filter === 'hala'
                  ? `${SERVICE_COLOR_STYLES.orange.tabActive} font-bold`
                  : SERVICE_COLOR_STYLES.orange.tabInactive
              }`}
            >
              <BuildingOfficeIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>Priemyselné haly</span>
            </button>
            <button
              type="button"
              aria-pressed={filter === 'pozemna'}
              onClick={() => setFilter('pozemna')}
              className={`px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border text-xs xl:text-[13px] font-semibold transition-colors min-h-[46px] inline-flex items-center gap-1.5 justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                filter === 'pozemna'
                  ? `${SERVICE_COLOR_STYLES.amber.tabActive} font-bold`
                  : SERVICE_COLOR_STYLES.amber.tabInactive
              }`}
            >
              <SunIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Pozemné konštrukcie</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Anonymous Projects Grid with smooth filter transition */}
        <div
          key={filter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-panel"
        >
          {filteredProjects.map((project) => {
            const isIndustrial = project.type === 'hala';
            const styles = isIndustrial ? SERVICE_COLOR_STYLES.orange : SERVICE_COLOR_STYLES.amber;
            const CategoryIcon =
              project.type === 'hala'
                ? BuildingOfficeIcon
                : project.type === 'domacnost'
                ? HomeIcon
                : SunIcon;
            return (
              <Link
                key={project.image}
                href="/realizacie"
                className={`bg-slate-950 border ${styles.cardBorder} rounded-2xl p-3.5 flex flex-col space-y-3 hover:bg-slate-950/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors group`}
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <SmartImage
                    src={project.image}
                    alt={project.alt}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 px-1">
                  <h3 className={`text-base font-bold text-white ${styles.groupHoverText} transition-colors inline-flex items-center gap-2`}>
                    <CategoryIcon className={`w-4 h-4 ${styles.icon} shrink-0`} />
                    <span>{project.category}</span>
                  </h3>
                  <span className="text-xs font-semibold text-amber-400">
                    Zobraziť →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Compact Before/After Comparison Showcase */}
        <ScrollReveal delay={80} className="mt-10 bg-slate-950 rounded-2xl p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4 text-left">
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Strecha haly pred a po montáži
              </h3>
              <p className="text-base text-slate-300 leading-relaxed">
                Porovnanie pred a po: posuňte jazdec vľavo alebo vpravo a porovnajte plochú strechu priemyselnej haly pred osadením fotovoltiky a po dokončení.
              </p>
              <div className="pt-1">
                <Link
                  href="/realizacie"
                  className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors min-h-[44px]"
                >
                  <span>Všetky realizácie a porovnanie</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                sizes="(max-width: 1024px) 100vw, 55vw"
                caption="Plochá strecha priemyselnej haly pred a po inštalácii fotovoltiky"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
