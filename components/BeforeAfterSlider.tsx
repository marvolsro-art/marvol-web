import React, { useState, useRef, useCallback } from 'react';
import { SmartImage } from '@/components/SmartImage';

export interface BeforeAfterSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  initialPosition?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Accessible Before/After comparison slider:
 * - Zero image distortion (both layers render at full 16:10 frame; "Pred" clipped via clip-path)
 * - Supports mouse drag, touch drag, click-to-seek, and keyboard arrows (Left/Right/Home/End)
 * - Uses SmartImage for LQIP blur + branded shimmer skeleton and zero layout shift
 */
export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc = '/realizacie/pred-hala.jpg',
  afterSrc = '/realizacie/po-hala.jpg',
  beforeAlt = 'Plochá strecha priemyselnej haly pred inštaláciou fotovoltiky',
  afterAlt = 'Plochá strecha priemyselnej haly po inštalácii fotovoltiky',
  beforeLabel = 'Pred',
  afterLabel = 'Po',
  caption = 'Plochá strecha priemyselnej haly pred a po inštalácii fotovoltiky',
  initialPosition = 50,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1024px',
  priority = false,
  className = '',
}) => {
  const [position, setPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const clamp = (val: number) => Math.max(0, Math.min(100, val));

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(pct));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        setPosition((p) => clamp(p - step));
        break;
      case 'ArrowRight':
        e.preventDefault();
        setPosition((p) => clamp(p + step));
        break;
      case 'Home':
        e.preventDefault();
        setPosition(0);
        break;
      case 'End':
        e.preventDefault();
        setPosition(100);
        break;
      case 'PageUp':
        e.preventDefault();
        setPosition((p) => clamp(p + 15));
        break;
      case 'PageDown':
        e.preventDefault();
        setPosition((p) => clamp(p - 15));
        break;
    }
  };

  const roundedPos = Math.round(position);

  return (
    <figure className={`w-full ${className}`}>
      <div
        ref={containerRef}
        data-ui="before-after-slider"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 select-none cursor-ew-resize touch-pan-y"
      >
        {/* Base Layer: PO (After) */}
        <div className="absolute inset-0">
          <SmartImage
            src={afterSrc}
            alt={afterAlt}
            sizes={sizes}
            priority={priority}
            className="object-cover pointer-events-none select-none"
          />
        </div>

        {/* Clipped Layer: PRED (Before) — exact same frame, zero image deformation */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SmartImage
            src={beforeSrc}
            alt={beforeAlt}
            sizes={sizes}
            priority={priority}
            className="object-cover pointer-events-none select-none"
          />
        </div>

        {/* Visible Labels: Pred / Po */}
        <div
          aria-hidden="true"
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-3 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-white text-xs sm:text-sm font-bold pointer-events-none"
        >
          {beforeLabel}
        </div>
        <div
          aria-hidden="true"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs sm:text-sm font-black pointer-events-none"
        >
          {afterLabel}
        </div>

        {/* Vertical Divider Line + Accessible Draggable / Keyboard Slider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Porovnanie strechy pred a po inštalácii fotovoltiky"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedPos}
          aria-valuetext={`${roundedPos} % zobrazenie pred inštaláciou`}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute top-0 bottom-0 z-30 -translate-x-1/2 flex items-center justify-center touch-none focus:outline-none group"
        >
          {/* Crisp vertical divider */}
          <div className="w-0.5 h-full bg-white shadow-[0_0_12px_rgba(2,6,23,0.85)] pointer-events-none" />

          {/* Circular grip button (>= 44px touch target) */}
          <div className="absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-amber-400 text-slate-950 border-2 border-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-amber-300">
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
                strokeWidth={2.5}
                d="M8 9l-3 3 3 3m8-6l3 3-3 3"
              />
            </svg>
          </div>
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm text-slate-300">
          <span>{caption}</span>
          <span className="text-xs text-slate-400">
            Potiahnite posuvník alebo použite šípky na klávesnici
          </span>
        </figcaption>
      )}
    </figure>
  );
};

export default BeforeAfterSlider;
