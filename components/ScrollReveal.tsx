import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Progressive-enhancement scroll reveal:
 * - SSR and no-JS always render visible (never a blank screen).
 * - Respects prefers-reduced-motion: reduce (renders immediately with zero travel).
 * - Only animates elements currently below the viewport fold; includes a failsafe timeout.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 20,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setState('shown');
      return;
    }

    const isMobile = window.innerWidth < 768;
    const visibilityRatio = isMobile ? 0.84 : 0.88;

    const isElementInVisibleArea = () => {
      const rect = el.getBoundingClientRect();
      // Reveal when element's top enters the visible viewport (above mobile sticky bar)
      // or if the user already scrolled past it (e.g. hash anchor jump)
      return rect.top < window.innerHeight * visibilityRatio || rect.bottom <= 0;
    };

    // Elements already in or above visible viewport stay immediately visible
    if (isElementInVisibleArea()) {
      setState('shown');
      return;
    }

    setState('hidden');

    let revealed = false;
    let rafId = 0;
    let failsafeTimer = 0;

    const cleanup = () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
      window.removeEventListener('resize', onScrollCheck);
      window.removeEventListener('hashchange', onScrollCheck);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (failsafeTimer) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = 0;
      }
    };

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setState('shown');
      cleanup();
    };

    const onScrollCheck = () => {
      if (rafId || revealed) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (isElementInVisibleArea()) {
          reveal();
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
        }
      },
      {
        threshold: isMobile ? 0.05 : 0.08,
        // Account for mobile bottom sticky bar (~70px) so reveals wait until content is truly visible
        rootMargin: isMobile ? '0px 0px -14% 0px' : '0px 0px -10% 0px',
      }
    );

    observer.observe(el);
    window.addEventListener('scroll', onScrollCheck, { passive: true });
    window.addEventListener('resize', onScrollCheck, { passive: true });
    window.addEventListener('hashchange', onScrollCheck);
    // Failsafe guarantee so content can never remain stuck at opacity-0 if IntersectionObserver misses
    failsafeTimer = window.setTimeout(reveal, 1400);

    return cleanup;
  }, []);

  const isHidden = state === 'hidden';

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: state === 'shown' ? `${delay}ms` : '0ms',
        transform: isHidden ? `translate3d(0, ${y}px, 0)` : 'translate3d(0, 0, 0)',
      }}
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isHidden ? 'opacity-0' : 'opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}

/**
 * Smooth viewport-triggered counter using tabular numerals.
 * Renders the exact target value on SSR and under prefers-reduced-motion.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale = 'sk-SK',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') {
      setDisplayValue(value);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(value);
      return;
    }

    const runAnimation = () => {
      if (hasAnimatedRef.current) {
        setDisplayValue(value);
        return;
      }
      hasAnimatedRef.current = true;
      const startVal = value * 0.65;
      const duration = 700;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (value - startVal) * eased;
        setDisplayValue(current);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };

      requestAnimationFrame(tick);
    };

    const isMobile = window.innerWidth < 768;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: isMobile ? '0px 0px -14% 0px' : '0px 0px -10% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const formatted = displayValue.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
