import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/SmartImage';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  PhoneIcon,
  FileTextIcon,
  WrenchIcon,
  ShieldIcon,
  CheckIcon,
} from '@/components/icons';
import { getServiceMetaByHref, SERVICE_COLOR_STYLES } from '@/lib/serviceColors';

interface ProcessStep {
  step: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  subpage: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Konzultácia & obhliadka',
    description: 'Posúdenie strechy, orientácie a stavu elektroinštalácie priamo na mieste.',
    image: '/realizacie/realizacia-pozemna-1.jpg',
    imageAlt: 'Pozemná fotovoltická konštrukcia v teréne z realizácie Marvol',
    subpage: '/sluzby/konzultacie-poradenstvo',
    icon: PhoneIcon,
  },
  {
    step: 2,
    title: 'Technický návrh & PVSOL',
    description: 'Prepočet výroby a návratnosti s možnosťou 3D simulácie oslnenia strechy.',
    image: '/realizacie/pred-hala.jpg',
    imageAlt: 'Letecký záber plochej strechy haly ako podklad pre návrh fotovoltiky',
    subpage: '/sluzby/navrh-projektu',
    icon: FileTextIcon,
  },
  {
    step: 3,
    title: 'Montáž a inštalácia',
    description: 'Osadenie nosných konštrukcií, panelov, hybridného striedača a batérie.',
    image: '/realizacie/detail-konstrukcia.jpg',
    imageAlt: 'Detail hliníkovej nosnej konštrukcie pre uchytenie fotovoltických panelov',
    subpage: '/sluzby/instalacia-montaz',
    icon: WrenchIcon,
  },
  {
    step: 4,
    title: 'Zapojenie & DC ochrana',
    description: 'Zapojenie DC/AC rozvádzačov, prepäťovej ochrany a bezpečnostných prvkov STN.',
    image: '/realizacie/detail-zapojenie.jpg',
    imageAlt: 'Detail zapojenia DC rozvádzača s prepäťovou a istiacou ochranou',
    subpage: '/sluzby/protipoziarna-ochrana-bezpecne-napatie',
    icon: ShieldIcon,
  },
  {
    step: 5,
    title: 'Odovzdanie & revízia',
    description: 'Odovzdanie podpísaním preberacieho protokolu, inštalácia aplikácie zariadenia a zaškolenie zákazníka, následne revízia.',
    image: '/realizacie/detail-rozvadzac.jpg',
    imageAlt: 'Detail zapojeného elektrického rozvádzača pripraveného na revíziu OPOS',
    subpage: '/sluzby/revizie-dotacie',
    icon: CheckIcon,
  },
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState<number>(5);

  // Advance visual progress smoothly as section enters and scrolls through viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(5);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth < 768;
      // Start advancing only once the section is visibly inside the viewport
      const startLine = isMobile ? vh * 0.55 : vh * 0.65;
      const span = isMobile ? Math.max(rect.height * 0.82, vh) : Math.max(rect.height * 0.78, vh * 0.6);
      const ratio = (startLine - rect.top) / span;
      const clamped = Math.min(Math.max(ratio, 0), 1);
      const stepIdx = Math.max(1, Math.min(5, Math.ceil(clamped * 5)));
      setActiveStep(stepIdx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const progressPct = ((activeStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="postup"
      aria-labelledby="postup-heading"
      className="py-14 sm:py-18 bg-slate-950 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (no eyebrow pill; alternates with left-aligned References & WhyUs) */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <h2 id="postup-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Ako prebieha realizácia fotovoltiky
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Päť nadväzujúcich krokov od obhliadky strechy a projektu až po odovzdanie diela, revíziu a pripojenie do siete.
          </p>
        </ScrollReveal>

        {/* Visual Progress Track (Desktop) */}
        <div className="hidden lg:block mb-8 px-10" aria-hidden="true">
          <div className="relative h-1 bg-slate-800 rounded-full">
            <div
              className="absolute inset-y-0 left-0 bg-amber-400 rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none"
              style={{ width: `${progressPct}%` }}
            />
            <div className="relative flex justify-between -top-2">
              {STEPS.map((s) => {
                const reached = s.step <= activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveStep(s.step)}
                    className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center transition-colors cursor-pointer ${
                      reached
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s.step}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Steps Grid */}
        <ol className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {STEPS.map((step) => {
            const StepIcon = step.icon;
            const reached = step.step <= activeStep;
            const { color } = getServiceMetaByHref(step.subpage);
            const styles = SERVICE_COLOR_STYLES[color];
            return (
              <li
                key={step.step}
                onMouseEnter={() => setActiveStep(step.step)}
                className={`rounded-2xl border ${styles.cardBorder} p-4 sm:p-5 flex flex-col justify-between space-y-4 transition-colors group ${
                  reached ? 'bg-slate-900' : 'bg-slate-900/60'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                    <SmartImage
                      src={step.image}
                      alt={step.imageAlt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        reached ? styles.iconBox : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <h3 className={`text-base font-bold text-white ${styles.groupHoverText} transition-colors leading-snug`}>
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={step.subpage}
                    className="text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 min-h-[44px] transition-colors"
                  >
                    <span>Podrobnosti kroku</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
