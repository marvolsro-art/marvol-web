import React, { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import {
  HomeIcon,
  BuildingOfficeIcon,
  SunIcon,
} from '@/components/icons';

interface ReferenceProject {
  type: 'domacnost' | 'hala' | 'pozemna';
  category: string;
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
      alt: 'Fotovoltické panely nainštalované na šikmej streche rodinného domu v podhorskom prostredí',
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
      alt: 'Fotovoltika na streche rodinného domu pri večernom západe slnka',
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
    <section id="referencie" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-sm font-semibold text-amber-400 px-3 py-1 rounded-full bg-amber-400/10">
            Realizácie po celom Slovensku
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Ukážky našich projektov
          </h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[48px] flex items-center justify-center cursor-pointer ${
                filter === 'all'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-300 hover:text-white'
              }`}
            >
              Všetko
            </button>
            <button
              type="button"
              onClick={() => setFilter('domacnost')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[48px] flex items-center gap-2 justify-center cursor-pointer ${
                filter === 'domacnost'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-300 hover:text-white'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>Rodinné domy</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('hala')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[48px] flex items-center gap-2 justify-center cursor-pointer ${
                filter === 'hala'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-300 hover:text-white'
              }`}
            >
              <BuildingOfficeIcon className="w-4 h-4" />
              <span>Priemyselné haly</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('pozemna')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[48px] flex items-center gap-2 justify-center cursor-pointer ${
                filter === 'pozemna'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-300 hover:text-white'
              }`}
            >
              <SunIcon className="w-4 h-4" />
              <span>Pozemné konštrukcie</span>
            </button>
          </div>
        </div>

        {/* Projects Cards Grid (linked to /realizacie) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Link
              key={project.image}
              href="/realizacie"
              className="bg-slate-950/80 border border-slate-800/60 rounded-2xl p-4 flex flex-col space-y-3 hover:border-amber-400/40 transition-colors group"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
                <SmartImage
                  src={project.image}
                  alt={project.alt}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {project.category}
                </h3>
                <span className="text-xs font-semibold text-amber-400">
                  Zobraziť →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact Before/After Slider Showcase on Homepage */}
        <div className="mt-16 bg-slate-950/80 border border-slate-800 rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
                Porovnanie pred a po
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Plochá strecha priemyselnej haly pred a po inštalácii fotovoltiky
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Posuňte jazdec vľavo alebo vpravo a porovnajte strechu haly pred osadením fotovoltických panelov a po dokončení inštalácie.
              </p>
              <div className="pt-2">
                <Link
                  href="/realizacie"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors min-h-[48px]"
                >
                  <span>Všetky realizácie &amp; porovnanie</span>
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
        </div>

      </div>
    </section>
  );
};
