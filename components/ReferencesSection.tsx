import React, { useState, useRef, useCallback, useEffect } from 'react';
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
  image: string;
  alt: string;
}

export const ReferencesSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'domacnost' | 'hala' | 'pozemna'>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const projects: ReferenceProject[] = [
    {
      type: 'domacnost',
      image: '/realizacie/realizacia-dom-kopce.jpg',
      alt: 'Fotovoltické panely nainštalované na šikmej streche rodinného domu',
    },
    {
      type: 'hala',
      image: '/realizacie/realizacia-hala-dron-2.jpg',
      alt: 'Letecký pohľad na fotovoltickú elektráreň na streche priemyselnej haly',
    },
    {
      type: 'domacnost',
      image: '/realizacie/realizacia-30-panelov.jpg',
      alt: 'Strešná fotovoltická inštalácia s radmi panelov na rodinnom dome',
    },
    {
      type: 'hala',
      image: '/realizacie/realizacia-hala-dron-1.jpg',
      alt: 'Rozsiahla fotovoltická inštalácia na plochej streche priemyselnej haly z dronu',
    },
    {
      type: 'domacnost',
      image: '/realizacie/realizacia-dom-zapad-slnka.jpg',
      alt: 'Fotovoltika na streche rodinného domu pri západe slnka',
    },
    {
      type: 'pozemna',
      image: '/realizacie/realizacia-pozemna-2.jpg',
      alt: 'Fotovoltické panely osadené na samostatnej pozemnej nosnej konštrukcii',
    },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter((p) => p.type === filter);
  const totalSlides = filteredProjects.length;
  const safeActiveIndex = Math.min(activeIndex, Math.max(0, totalSlides - 1));

  const handleFilterChange = (nextFilter: 'all' | 'domacnost' | 'hala' | 'pozemna') => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updateActiveSlideFromScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el || totalSlides <= 1) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    if (maxScrollLeft <= 1) return;

    if (el.scrollLeft <= 2) {
      setActiveIndex(0);
      return;
    }

    if (el.scrollLeft >= maxScrollLeft - 2) {
      setActiveIndex(totalSlides - 1);
      return;
    }

    const viewportCenter = el.scrollLeft + el.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    const children = el.children;
    for (let i = 0; i < children.length; i += 1) {
      const child = children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(childCenter - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    }

    setActiveIndex(closestIndex);
  }, [totalSlides]);

  const handleSliderScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateActiveSlideFromScroll();
    });
  }, [updateActiveSlideFromScroll]);

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const el = sliderRef.current;
      if (!el || totalSlides <= 1) return;

      const clampedIndex = Math.max(0, Math.min(totalSlides - 1, targetIndex));
      const slide = el.children[clampedIndex] as HTMLElement | undefined;
      if (!slide) return;

      const paddingLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
      const targetLeft = Math.max(0, slide.offsetLeft - paddingLeft);
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      el.scrollTo({
        left: targetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clampedIndex);
    },
    [totalSlides]
  );

  const handleSliderKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const el = sliderRef.current;
      if (!el || el.scrollWidth <= el.clientWidth + 1) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToSlide(safeActiveIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToSlide(safeActiveIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSlide(totalSlides - 1);
      }
    },
    [safeActiveIndex, scrollToSlide, totalSlides]
  );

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
              onClick={() => handleFilterChange('all')}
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
              onClick={() => handleFilterChange('domacnost')}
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
              onClick={() => handleFilterChange('hala')}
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
              onClick={() => handleFilterChange('pozemna')}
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

        {/* Anonymous Projects: mobile horizontal swipe slider (< md) + desktop grid (>= md, unchanged) */}
        <div
          key={filter}
          ref={sliderRef}
          onScroll={handleSliderScroll}
          onKeyDown={handleSliderKeyDown}
          role="region"
          aria-label="Galéria realizácií"
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 py-1 -my-1 scroll-pl-4 sm:scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:snap-none md:mx-0 md:px-0 md:py-0 md:my-0 md:scroll-pl-0 animate-fade-in-panel"
        >
          {filteredProjects.map((project, index) => {
            const isIndustrial = project.type === 'hala';
            const styles = isIndustrial ? SERVICE_COLOR_STYLES.orange : SERVICE_COLOR_STYLES.amber;
            return (
              <Link
                key={project.image}
                href="/realizacie"
                aria-label={`${project.alt} (${index + 1} z ${totalSlides})`}
                className={`${
                  totalSlides > 1 ? 'w-[88%]' : 'w-full'
                } shrink-0 snap-start md:w-auto md:shrink md:snap-align-none bg-slate-950 border ${styles.cardBorder} rounded-2xl p-3 hover:bg-slate-950/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors group block`}
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <SmartImage
                    src={project.image}
                    alt={project.alt}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile-only Slider Controls & Indicators */}
        {totalSlides > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3 md:hidden">
            <button
              type="button"
              onClick={() => scrollToSlide(safeActiveIndex - 1)}
              disabled={safeActiveIndex === 0}
              aria-label="Predchádzajúca realizácia"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-950 border border-slate-800 text-slate-200 inline-flex items-center justify-center transition-colors hover:border-amber-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-800 disabled:hover:text-slate-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 shrink-0"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.25}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="flex flex-col items-center gap-1.5 min-w-0">
              <div
                role="group"
                aria-label="Výber fotografie realizácie"
                className="flex items-center justify-center gap-1"
              >
                {filteredProjects.map((project, index) => {
                  const isActive = index === safeActiveIndex;
                  return (
                    <button
                      key={project.image}
                      type="button"
                      onClick={() => scrollToSlide(index)}
                      aria-label={`Zobraziť fotografiu ${index + 1} z ${totalSlides}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="p-1.5 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-full"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-2 rounded-full transition-all duration-200 motion-reduce:transition-none ${
                          isActive
                            ? 'w-5 bg-amber-400'
                            : 'w-2 bg-slate-600 hover:bg-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span
                className="text-xs font-semibold text-slate-300 tabular-nums"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="sr-only">Fotografia </span>
                {safeActiveIndex + 1} / {totalSlides}
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(safeActiveIndex + 1)}
              disabled={safeActiveIndex >= totalSlides - 1}
              aria-label="Ďalšia realizácia"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-950 border border-slate-800 text-slate-200 inline-flex items-center justify-center transition-colors hover:border-amber-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-800 disabled:hover:text-slate-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 shrink-0"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.25}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}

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
