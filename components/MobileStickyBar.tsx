import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { COMPANY_DETAILS } from '@/constants/company';
import { readValidCookieConsent } from '@/lib/gtag';
import { scrollToHashElement } from '@/lib/scroll';

const PAGES_WITH_DOPYT_ANCHOR = new Set<string>([
  '/kontakt',
  '/fotovoltika-pre-domacnosti',
  '/fotovoltika-pre-firmy',
  '/bateriove-uloziska-bess',
  '/elektroinstalacie-revizie',
  '/sluzby/navrh-projektu',
  '/sluzby/instalacia-montaz',
  '/sluzby/konzultacie-poradenstvo',
  '/sluzby/protipoziarna-ochrana-bezpecne-napatie',
  '/sluzby/revizie-dotacie',
]);

export const MobileStickyBar: React.FC = () => {
  const router = useRouter();
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(false);
  const isHomePage = router.pathname === '/';
  // Na domovskej stránke sa lišta zobrazí až po odscrollovaní hero sekcie (žiadna duplicita CTA)
  const [pastHero, setPastHero] = useState<boolean>(!isHomePage);

  useEffect(() => {
    if (!isHomePage) {
      setPastHero(true);
      return;
    }
    const onScroll = () => {
      const hero = document.getElementById('fotovoltika');
      const limit = hero ? hero.getBoundingClientRect().bottom : window.innerHeight * 0.9 - window.scrollY;
      setPastHero(limit < 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHomePage]);

  useEffect(() => {
    const syncVisibility = (e?: Event) => {
      if (e && 'detail' in e) {
        const detail = (e as CustomEvent<{ open?: boolean }>).detail;
        if (typeof detail?.open === 'boolean') {
          setCookieBannerOpen(detail.open);
          return;
        }
      }
      if (document.documentElement.dataset.cookieBannerOpen === 'true') {
        setCookieBannerOpen(true);
        return;
      }
      if (document.documentElement.dataset.cookieBannerOpen === 'false') {
        setCookieBannerOpen(false);
        return;
      }
      // Initial mount before CookieConsent effect completes
      setCookieBannerOpen(readValidCookieConsent() === null);
    };

    syncVisibility();
    window.addEventListener('marvolCookieBannerVisibility', syncVisibility);
    return () => {
      window.removeEventListener('marvolCookieBannerVisibility', syncVisibility);
    };
  }, []);

  if (cookieBannerOpen || !pastHero) {
    return null;
  }

  // Determine the primary CTA button label and target based on active page (never link to a missing anchor)
  const isHome = router.pathname === '/';
  const hasDopytAnchor = PAGES_WITH_DOPYT_ANCHOR.has(router.pathname);

  let ctaHref = '/#kalkulacka';
  let ctaLabel = 'Kalkulačka úspory';

  if (isHome) {
    ctaHref = '#kalkulacka';
    ctaLabel = 'Kalkulačka úspory';
  } else if (router.pathname === '/kontakt') {
    ctaHref = '#dopyt';
    ctaLabel = 'Odoslať dopyt';
  } else if (hasDopytAnchor) {
    ctaHref = '#dopyt';
    ctaLabel = 'Získať návrh';
  }

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (ctaHref.startsWith('#')) {
      const id = ctaHref.slice(1);
      const scrolled = scrollToHashElement(id, 'smooth');
      if (scrolled) {
        e.preventDefault();
        window.history.replaceState(null, '', `#${id}`);
      }
    }
  };

  return (
    <aside
      data-ui="mobile-sticky-bar"
      aria-label="Rýchly mobilný kontakt a dopyt"
      className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 px-3.5 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] flex items-center justify-between gap-2.5 sm:hidden shadow-[0_-10px_25px_rgba(0,0,0,0.5)]" /* taste-skill-ignore: real overlay sticky bar */
    >
      {/* 1. Quick Direct Call Button */}
      <a
        href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
        className="flex-1 py-3 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-transform min-h-[48px]"
        aria-label={`Zavolať do spoločnosti Marvol: ${COMPANY_DETAILS.contact.phone}`}
      >
        <svg
          className="w-4 h-4 text-emerald-400 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
        <span className="truncate">Zavolať</span>
      </a>

      {/* 2. Action / Calculator / Inquiry Button */}
      {ctaHref.startsWith('#') ? (
        <a
          href={ctaHref}
          onClick={handleCtaClick}
          className="flex-[1.3] py-3 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform min-h-[48px] text-center"
        >
          <span className="truncate">{ctaLabel}</span>
        </a>
      ) : (
        <Link
          href={ctaHref}
          className="flex-[1.3] py-3 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform min-h-[48px] text-center"
        >
          <span className="truncate">{ctaLabel}</span>
        </Link>
      )}
    </aside>
  );
};

export default MobileStickyBar;
