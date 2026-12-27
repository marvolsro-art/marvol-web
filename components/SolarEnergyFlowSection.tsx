import React, { useEffect, useRef, useState } from 'react';

interface EnergyStage {
  id: string;
  label: string;
  detail: string;
  metric: string;
}

const STAGES: EnergyStage[] = [
  {
    id: 'panels',
    label: 'Strešné panely',
    detail: 'Premieňajú denné svetlo na jednosmerný prúd (DC).',
    metric: '3,1 kWp',
  },
  {
    id: 'inverter',
    label: 'Hybridný striedač',
    detail: 'Riadi 3 fázy a smeruje výrobu podľa aktuálnej záťaže.',
    metric: '3F riadenie',
  },
  {
    id: 'battery',
    label: 'Batéria LiFePO4 (doplnok)',
    detail: 'Voliteľný doplnok: ukladá prebytky na večer a zálohuje pri výpadku.',
    metric: 'až 530 € / rok s batériou',
  },
  {
    id: 'home',
    label: 'Domácnosť',
    detail: 'Znižuje odber zo siete a ročné účty za elektrinu.',
    metric: '447 € / rok úspora bez batérie',
  },
];

/**
 * Scroll-driven photovoltaics energy-flow section powered by lazy-loaded GSAP ScrollTrigger.
 * - Draws the SVG energy circuit (Slnko/Panely -> Striedač -> Batéria -> Dom) as the user scrolls.
 * - Lights up solar panels sequentially, pulses energy packets along the circuit, and fills the LiFePO4 battery.
 * - Mobile uses a compact, non-janky layout; prefers-reduced-motion renders immediately in the final lit state.
 * - GSAP is imported dynamically inside useEffect so it never bloats initial SSR/TTI.
 */
export const SolarEnergyFlowSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [chargePercent, setChargePercent] = useState<number>(100);
  const [activeStage, setActiveStage] = useState<number>(3);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setChargePercent(100);
      setActiveStage(3);
      return;
    }

    let isCancelled = false;
    let mm: { revert: () => void } | null = null;
    let cleanupListeners: (() => void) | null = null;

    const syncProgress = (p: number) => {
      const clamped = Math.min(Math.max(p, 0), 1);
      setChargePercent(Math.round(15 + clamped * 85));
      if (clamped < 0.25) setActiveStage(0);
      else if (clamped < 0.52) setActiveStage(1);
      else if (clamped < 0.78) setActiveStage(2);
      else setActiveStage(3);
    };

    const initGsap = async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (isCancelled || !sectionRef.current || !svgRef.current) return;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const setupTimeline = (isMobile: boolean) => {
          const paths = svgRef.current?.querySelectorAll<SVGPathElement>('[data-flow-path]');
          const panels = svgRef.current?.querySelectorAll<SVGRectElement>('[data-solar-panel]');
          const batteryCells = svgRef.current?.querySelectorAll<SVGRectElement>('[data-battery-cell]');
          const homeWindows = svgRef.current?.querySelectorAll<SVGRectElement>('[data-home-window]');
          const pulseDots = svgRef.current?.querySelectorAll<SVGCircleElement>('[data-pulse-dot]');
          const sunRays = svgRef.current?.querySelector<SVGGElement>('[data-sun-rays]');

          if (!paths || !panels || !batteryCells || !homeWindows) return;

          // Prepare SVG stroke drawing
          paths.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });

          gsap.set(panels, { opacity: 0.28 });
          gsap.set(batteryCells, { scaleY: 0, transformOrigin: 'bottom center', opacity: 0.2 });
          gsap.set(homeWindows, { opacity: 0.2 });
          if (pulseDots) {
            gsap.set(pulseDots, { opacity: 0 });
          }

          if (sunRays) {
            gsap.to(sunRays, {
              rotation: 360,
              duration: 42,
              repeat: -1,
              ease: 'none',
              transformOrigin: 'center center',
            });
          }

          const stateObj = { charge: 15 };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              // Mobile: wait until the top of the section reaches the upper third of the viewport
              // and stretch scrub across at least one full viewport height so all 4 stages are clearly visible.
              start: isMobile ? 'top 35%' : 'top 58%',
              end: isMobile
                ? () => `+=${Math.max(window.innerHeight, 680)}`
                : 'bottom 68%',
              scrub: isMobile ? 0.75 : 0.8,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                syncProgress(self.progress);
              },
              onUpdate: (self) => {
                syncProgress(self.progress);
              },
            },
          });

          // Sync initial React state with current scroll position (prevents showing 100% before reaching section)
          syncProgress(tl.scrollTrigger?.progress ?? 0);

          // 1. Light up solar panels sequentially
          tl.to(panels, {
            opacity: 1,
            stagger: 0.08,
            duration: 0.28,
            ease: 'power2.out',
          }, 0);

          // 2. Draw DC cable: Panels -> Inverter
          if (paths[0]) {
            tl.to(paths[0], { strokeDashoffset: 0, duration: 0.26, ease: 'none' }, 0.14);
          }

          // 3. Draw AC/DC cable: Inverter -> Battery
          if (paths[1]) {
            tl.to(paths[1], { strokeDashoffset: 0, duration: 0.26, ease: 'none' }, 0.38);
          }

          // 4. Fill battery cells progressively
          tl.to(batteryCells, {
            scaleY: 1,
            opacity: 1,
            stagger: 0.07,
            duration: 0.28,
            ease: 'power2.out',
          }, 0.46);

          // 5. Draw supply cable: Battery -> Home
          if (paths[2]) {
            tl.to(paths[2], { strokeDashoffset: 0, duration: 0.26, ease: 'none' }, 0.62);
          }

          // 6. Illuminate home windows
          tl.to(homeWindows, {
            opacity: 1,
            stagger: 0.05,
            duration: 0.22,
            ease: 'power2.out',
          }, 0.76);

          // Animate charge numeric tracker
          tl.to(stateObj, { charge: 100, duration: 1, ease: 'none' }, 0);

          // Subtle travelling energy dots along the conduits (continuous GPU transform loop on desktop)
          if (pulseDots && pulseDots.length > 0 && !isMobile) {
            tl.to(pulseDots, { opacity: 0.95, duration: 0.2 }, 0.35);

            if (pulseDots[0]) {
              gsap.fromTo(
                pulseDots[0],
                { attr: { cx: 244, cy: 148 } },
                { attr: { cx: 368, cy: 148 }, duration: 1.9, repeat: -1, ease: 'none' }
              );
            }
            if (pulseDots[1]) {
              gsap.fromTo(
                pulseDots[1],
                { attr: { cx: 472, cy: 148 } },
                { attr: { cx: 586, cy: 148 }, duration: 1.9, repeat: -1, delay: 0.6, ease: 'none' }
              );
            }
            if (pulseDots[2]) {
              gsap.fromTo(
                pulseDots[2],
                { attr: { cx: 690, cy: 148 } },
                { attr: { cx: 794, cy: 148 }, duration: 1.9, repeat: -1, delay: 1.1, ease: 'none' }
              );
            }
          }
        };

        const matchMedia = gsap.matchMedia();
        matchMedia.add('(max-width: 767px)', () => {
          setupTimeline(true);
        }, sectionRef);
        matchMedia.add('(min-width: 768px)', () => {
          setupTimeline(false);
        }, sectionRef);
        mm = matchMedia;

        // Refresh ScrollTrigger positions after fonts, lazy images above section, resize, or orientation changes
        let refreshTimer = 0;
        let lastBodyHeight = document.body.scrollHeight;
        let lastWindowWidth = window.innerWidth;

        const scheduleRefresh = () => {
          if (isCancelled) return;
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            refreshTimer = 0;
            if (!isCancelled) {
              ScrollTrigger.refresh();
            }
          }, 120);
        };

        const onWindowLoad = () => scheduleRefresh();
        const onOrientationChange = () => scheduleRefresh();
        const onResize = () => {
          const currentWidth = window.innerWidth;
          // Avoid thrashing on mobile address-bar-only height changes; refresh on width changes or desktop resize
          if (currentWidth !== lastWindowWidth || currentWidth >= 768) {
            lastWindowWidth = currentWidth;
            scheduleRefresh();
          }
        };

        window.addEventListener('load', onWindowLoad);
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('orientationchange', onOrientationChange);

        // Refresh once web fonts finish loading
        if (document.fonts && typeof document.fonts.ready?.then === 'function') {
          document.fonts.ready.then(() => {
            scheduleRefresh();
          });
        }

        // Refresh when lazy images finish loading and potentially shift layout height above this section
        const pendingImages: HTMLImageElement[] = [];
        document.querySelectorAll('img').forEach((img) => {
          if (!img.complete) {
            img.addEventListener('load', scheduleRefresh, { once: true });
            img.addEventListener('error', scheduleRefresh, { once: true });
            pendingImages.push(img);
          }
        });

        // Observe document body height changes (catches late-loading lazy media or dynamic UI above section)
        let resizeObserver: ResizeObserver | null = null;
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(() => {
            const nextHeight = document.body.scrollHeight;
            if (Math.abs(nextHeight - lastBodyHeight) > 4) {
              lastBodyHeight = nextHeight;
              scheduleRefresh();
            }
          });
          resizeObserver.observe(document.body);
        }

        // Initial post-paint refresh
        const rafId = window.requestAnimationFrame(() => {
          if (!isCancelled) ScrollTrigger.refresh();
        });

        cleanupListeners = () => {
          window.cancelAnimationFrame(rafId);
          if (refreshTimer) window.clearTimeout(refreshTimer);
          window.removeEventListener('load', onWindowLoad);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('orientationchange', onOrientationChange);
          pendingImages.forEach((img) => {
            img.removeEventListener('load', scheduleRefresh);
            img.removeEventListener('error', scheduleRefresh);
          });
          resizeObserver?.disconnect();
        };
      } catch {
        // Fallback: stay fully lit and readable
        setChargePercent(100);
        setActiveStage(3);
      }
    };

    initGsap();

    return () => {
      isCancelled = true;
      cleanupListeners?.();
      mm?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tok-energie"
      aria-labelledby="tok-energie-heading"
      className="py-14 sm:py-18 bg-slate-950 text-white relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (alternating alignment with neighbouring left-aligned sections) */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <h2 id="tok-energie-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Ako prúdi energia zo strechy do zásuvky
          </h2>
        </div>

        {/* Architectural SVG Energy Circuit */}
        <div className="bg-slate-900 rounded-2xl p-4 sm:p-7">
          {/* Keep circuit diagram visible below fixed header while scrolling through the 4 stages on mobile */}
          <div
            data-ui="energy-flow-sticky"
            className="sticky top-[var(--header-height,120px)] z-20 bg-slate-900 -mx-4 px-4 pt-2.5 pb-3 mb-2 border-b border-slate-800/70 md:static md:mx-0 md:px-0 md:pt-0 md:pb-0 md:mb-0 md:border-b-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-2.5 mb-2.5 text-xs sm:text-sm">
              <span className="font-semibold text-slate-200">
                Tok fotovoltickej energie (DC → AC → LiFePO4 → Dom)
              </span>
              <span
                data-testid="battery-charge-indicator"
                className="font-bold text-emerald-400 tabular-nums shrink-0 whitespace-nowrap"
              >
                Nabitie batérie: {chargePercent} %
              </span>
            </div>

            <div className="w-full overflow-hidden">
            <svg
              ref={svgRef}
              viewBox="0 0 960 250"
              role="img"
              aria-label="Schéma toku energie: slnko a fotovoltické panely napájajú hybridný striedač, ten nabíja batériu LiFePO4 a dodáva elektrinu do domu"
              className="w-full h-auto max-h-[250px] block"
            >
              {/* Background guide rails (subtle slate) */}
              <path d="M 244 148 L 368 148" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M 472 148 L 586 148" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M 690 148 L 794 148" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />

              {/* Animated energy flow conduits */}
              <path
                data-flow-path
                d="M 244 148 L 368 148"
                stroke="#f59e0b"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                data-flow-path
                d="M 472 148 L 586 148"
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                data-flow-path
                d="M 690 148 L 794 148"
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Pulsing energy packets */}
              <circle data-pulse-dot cx="290" cy="148" r="5.5" fill="#fbbf24" />
              <circle data-pulse-dot cx="530" cy="148" r="5.5" fill="#34d399" />
              <circle data-pulse-dot cx="742" cy="148" r="5.5" fill="#34d399" />

              {/* NODE 1: Sun + 4 Solar Panels */}
              <g>
                {/* Sun */}
                <g data-sun-rays>
                  <line x1="70" y1="22" x2="70" y2="32" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="70" y1="68" x2="70" y2="78" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="42" y1="50" x2="52" y2="50" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="88" y1="50" x2="98" y2="50" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="50" y1="30" x2="57" y2="37" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="83" y1="63" x2="90" y2="70" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="90" y1="30" x2="83" y2="37" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="57" y1="63" x2="50" y2="70" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                </g>
                <circle cx="70" cy="50" r="14" fill="#f59e0b" />

                {/* Panel Array Frame */}
                <rect x="44" y="102" width="198" height="92" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                {/* 4 Solar Panels lighting up in sequence */}
                <rect data-solar-panel x="54" y="112" width="40" height="72" rx="4" fill="#f59e0b" fillOpacity="0.88" stroke="#fbbf24" strokeWidth="1.5" />
                <rect data-solar-panel x="100" y="112" width="40" height="72" rx="4" fill="#f59e0b" fillOpacity="0.88" stroke="#fbbf24" strokeWidth="1.5" />
                <rect data-solar-panel x="146" y="112" width="40" height="72" rx="4" fill="#f59e0b" fillOpacity="0.88" stroke="#fbbf24" strokeWidth="1.5" />
                <rect data-solar-panel x="192" y="112" width="40" height="72" rx="4" fill="#f59e0b" fillOpacity="0.88" stroke="#fbbf24" strokeWidth="1.5" />

                {/* Cell grid lines over panels */}
                <line x1="54" y1="148" x2="232" y2="148" stroke="#0f172a" strokeWidth="1.5" strokeOpacity="0.45" />
                <text x="143" y="220" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                  1. Panely (DC)
                </text>
              </g>

              {/* NODE 2: Hybrid Inverter */}
              <g>
                <rect x="370" y="96" width="100" height="104" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                <rect x="386" y="112" width="68" height="28" rx="5" fill="#1e293b" />
                <text x="420" y="131" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="800">
                  3F AC
                </text>
                {/* Status LEDs */}
                <circle cx="398" cy="162" r="5" fill="#10b981" />
                <circle cx="420" cy="162" r="5" fill="#f59e0b" />
                <circle cx="442" cy="162" r="5" fill="#10b981" />
                <path d="M 390 182 Q 405 170 420 182 T 450 182" stroke="#f59e0b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <text x="420" y="220" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                  2. Striedač
                </text>
              </g>

              {/* NODE 3: LiFePO4 Battery Stack (fills with scroll) */}
              <g>
                <rect x="614" y="84" width="48" height="10" rx="3" fill="#475569" />
                <rect x="588" y="94" width="100" height="106" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                {/* 4 stacked battery modules filling from bottom to top */}
                <rect data-battery-cell x="600" y="172" width="76" height="18" rx="4" fill="#10b981" />
                <rect data-battery-cell x="600" y="149" width="76" height="18" rx="4" fill="#10b981" />
                <rect data-battery-cell x="600" y="126" width="76" height="18" rx="4" fill="#34d399" />
                <rect data-battery-cell x="600" y="103" width="76" height="18" rx="4" fill="#34d399" />
                <text x="638" y="220" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                  3. Batéria ({chargePercent} %)
                </text>
              </g>

              {/* NODE 4: House */}
              <g>
                {/* Roof */}
                <path d="M 786 132 L 856 84 L 926 132 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round" />
                {/* Walls */}
                <rect x="798" y="132" width="116" height="68" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                {/* Illuminated windows */}
                <rect data-home-window x="814" y="146" width="24" height="22" rx="3" fill="#fbbf24" />
                <rect data-home-window x="874" y="146" width="24" height="22" rx="3" fill="#fbbf24" />
                {/* Door */}
                <rect x="846" y="160" width="20" height="40" rx="2" fill="#334155" />
                <text x="856" y="220" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                  4. Domácnosť
                </text>
              </g>
            </svg>
            </div>
          </div>

          {/* 4-Stage Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 pt-4 mt-3 items-stretch">
            {STAGES.map((stage, idx) => {
              const isHighlighted = idx <= activeStage;
              return (
                <div
                  key={stage.id}
                  className={`h-full px-3.5 py-3.5 xl:px-3 rounded-xl flex flex-col transition-colors duration-300 ${
                    isHighlighted ? 'bg-slate-950' : 'bg-slate-950/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[20px]">
                    <span className="text-[13px] sm:text-sm xl:text-[13.5px] font-bold text-white leading-5 whitespace-nowrap">
                      {stage.label}
                    </span>
                    <span
                      className={`text-[11px] sm:text-xs xl:text-[11px] font-bold leading-5 tabular-nums whitespace-nowrap shrink-0 text-right tracking-tight ${
                        idx >= 2 ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {stage.metric}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{stage.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolarEnergyFlowSection;
