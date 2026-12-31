import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { COMPANY_DETAILS } from '@/constants/company';
import { SunIcon, WrenchIcon, BoltIcon, MapPinIcon } from '@/components/icons';
import { scrollToHashElement } from '@/lib/scroll';
import { SERVICE_COLOR_STYLES, type ServiceColor } from '@/lib/serviceColors';

export interface NavDropdownItem {
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  badgeColor?: ServiceColor;
  icon: 'home' | 'building' | 'battery' | 'blueprint' | 'wrench' | 'chat' | 'shield' | 'document';
}

export const FOTOVOLTIKA_ITEMS: NavDropdownItem[] = [
  {
    title: 'Pre domácnosti',
    subtitle: 'Rodinné domy, úspora až 80 % a dotácia do 1 000 € (so zvýhodnením do 1 150 €)',
    href: '/fotovoltika-pre-domacnosti',
    badge: 'Dotácia SIEA',
    badgeColor: 'amber',
    icon: 'home',
  },
  {
    title: 'Pre firmy & priemysel',
    subtitle: 'Komerčné FVE, ochrana pred cenami energií a Zelená podnikom',
    href: '/fotovoltika-pre-firmy',
    badge: 'B2B riešenia',
    badgeColor: 'orange',
    icon: 'building',
  },
  {
    title: 'Batériové úložiská BESS & EV Wallboxy',
    subtitle: 'LiFePO4 úložiská, záložný zdroj UPS a solárne nabíjanie EV',
    href: '/bateriove-uloziska-bess',
    badge: 'Sebestačnosť',
    badgeColor: 'emerald',
    icon: 'battery',
  },
];

export const SLUZBY_ITEMS: NavDropdownItem[] = [
  {
    title: 'Návrh projektu & Projektovanie',
    subtitle: 'Autorizovaný projekt, návratnosť a možnosť 3D analýzy',
    href: '/sluzby/navrh-projektu',
    badge: 'Inžiniering',
    badgeColor: 'violet',
    icon: 'blueprint',
  },
  {
    title: 'Montáž a inštalácia na kľúč',
    subtitle: 'Certifikovaná montáž panelov, striedačov a zapojenie',
    href: '/sluzby/instalacia-montaz',
    badge: 'Na kľúč',
    badgeColor: 'amber',
    icon: 'wrench',
  },
  {
    title: 'Konzultácie a energetické poradenstvo',
    subtitle: 'Posúdenie spotreby, optimalizácia taríf a audit',
    href: '/sluzby/konzultacie-poradenstvo',
    badge: 'Bezplatne',
    badgeColor: 'violet',
    icon: 'chat',
  },
  {
    title: 'Protipožiarna ochrana & Bezpečné napätie',
    subtitle: 'Rapid Shutdown, AFDD ochrana, bezpečné DC < 120 V a STN normy',
    href: '/sluzby/protipoziarna-ochrana-bezpecne-napatie',
    badge: 'Bezpečnosť STN',
    badgeColor: 'sky',
    icon: 'shield',
  },
  {
    title: 'Revízie & Dotácie SIEA',
    subtitle: 'Úradné správy § 24, termovízia Fluke a dotácie',
    href: '/sluzby/revizie-dotacie',
    badge: 'Úradné revízie',
    badgeColor: 'sky',
    icon: 'document',
  },
];

export const Header: React.FC = () => {
  const router = useRouter();
  const isHome = router.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dropdown state supporting backward-compatible 'riesenia' alias for tests
  const [activeDropdown, setActiveDropdown] = useState<'riesenia' | 'sluzby' | null>(null);

  // Mobile drawer accordion toggle states
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const hamburgerBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerCloseBtnRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpenRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Active route detection for desktop navigation highlighting
  const isFotovoltikaActive = [
    '/fotovoltika-pre-domacnosti',
    '/fotovoltika-pre-firmy',
    '/bateriove-uloziska-bess',
  ].includes(router.pathname);

  const isSluzbyActive =
    router.pathname.startsWith('/sluzby') ||
    ['/elektroinstalacie-revizie'].includes(router.pathname);

  const isRealizacieActive = router.pathname === '/realizacie';
  const isKontaktActive = router.pathname === '/kontakt';

  // Publish exact header height to --header-height CSS variable for sticky sections and anchor offsets
  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof window === 'undefined') return;

    const updateHeaderHeight = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--header-height', `${h}px`);
      }
    };

    updateHeaderHeight();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateHeaderHeight);
      ro.observe(el);
    }
    window.addEventListener('resize', updateHeaderHeight, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, [scrolled]);

  // Scroll detection for navbar background styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Route change listener to auto-close drawer and dropdowns
  useEffect(() => {
    const handleRouteChange = () => {
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    };
    if (router.events) {
      router.events.on('routeChangeStart', handleRouteChange);
      return () => {
        router.events.off('routeChangeStart', handleRouteChange);
      };
    }
  }, [router]);

  // Body scroll lock + accessible focus entry/restoration & focus trap for mobile drawer
  useEffect(() => {
    if (mobileMenuOpen) {
      wasMobileMenuOpenRef.current = true;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = window.setTimeout(() => {
        drawerCloseBtnRef.current?.focus({ preventScroll: true });
      }, 30);

      const handleFocusTrap = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMobileMenuOpen(false);
          return;
        }
        if (e.key !== 'Tab' || !drawerRef.current) return;
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !drawerRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      };

      window.addEventListener('keydown', handleFocusTrap);

      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleFocusTrap);
        document.body.style.overflow = originalOverflow;
      };
    } else if (wasMobileMenuOpenRef.current) {
      wasMobileMenuOpenRef.current = false;
      window.requestAnimationFrame(() => {
        hamburgerBtnRef.current?.focus({ preventScroll: true });
      });
    }
  }, [mobileMenuOpen]);

  // Keyboard accessibility: Escape key closes desktop dropdowns
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Click outside listener to dismiss desktop dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Desktop Hover Bridge handlers (180ms delay to prevent flicker)
  const handleMouseEnter = (menu: 'riesenia' | 'sluzby') => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  // Route-aware helper for hash links
  const getHashHref = (hash: string) => {
    return isHome ? hash : `/${hash}`;
  };

  // Smooth scroll handler for anchor links when on homepage
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    wasMobileMenuOpenRef.current = false;
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    if (isHome && hash.startsWith('#')) {
      e.preventDefault();
      document.body.style.overflow = '';
      requestAnimationFrame(() => {
        scrollToHashElement(hash, 'smooth');
        window.history.replaceState(null, '', hash);
      });
    }
  };

  // Helper for badge styles
  const getBadgeClasses = (color?: ServiceColor) => {
    if (!color) {
      return 'bg-slate-700/50 text-slate-300 border-slate-600/30';
    }
    return SERVICE_COLOR_STYLES[color].badge;
  };

  // Render SVG icons with 24x24 viewBox using each service's dedicated color
  const renderIcon = (icon: NavDropdownItem['icon'], className = 'w-5 h-5') => {
    switch (icon) {
      case 'home':
        return (
          <svg className={`${className} text-amber-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        );
      case 'building':
        return (
          <svg className={`${className} text-orange-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      case 'battery':
        return (
          <svg className={`${className} text-emerald-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="6" width="17" height="12" rx="2.5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 10.5v3" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 9.5l-2.5 3h3.5l-1 3" />
          </svg>
        );
      case 'blueprint':
        return (
          <svg className={`${className} text-violet-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case 'wrench':
        return (
          <svg className={`${className} text-amber-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
          </svg>
        );
      case 'chat':
        return (
          <svg className={`${className} text-violet-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        );
      case 'shield':
        return (
          <svg className={`${className} text-sky-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case 'document':
        return (
          <svg className={`${className} text-sky-400 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <header ref={headerRef} data-ui="header" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner Bar — non-wrapping at 768px tablet and desktop */}
      <div className="bg-slate-950 text-slate-300 text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8 border-b border-slate-800"> {/* taste-skill-ignore: header top bar */}
        <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-2 md:gap-4">
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <a
              href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
              className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors py-0.5 whitespace-nowrap shrink-0"
            >
              <svg className="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-semibold text-white"><span className="sm:hidden">Infolinka:</span><span className="hidden sm:inline">Infolinka &amp; Servis:</span></span>
              <span className="whitespace-nowrap font-semibold text-slate-200">{COMPANY_DETAILS.contact.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_DETAILS.contact.email}`}
              className="hidden sm:inline-flex md:hidden lg:inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors py-0.5 whitespace-nowrap shrink-0"
            >
              <svg className="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{COMPANY_DETAILS.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center shrink-0">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
              <span><span className="sm:hidden">Dotácie otvorené</span><span className="hidden sm:inline">Dotácie Zelená solidarita &amp; Zelená podnikom otvorené</span></span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        aria-label="Hlavná navigácia"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/95 backdrop-blur-md shadow-xl py-2.5 sm:py-3 border-b border-slate-800' /* taste-skill-ignore: sticky nav overlay */
            : 'bg-slate-950/95 backdrop-blur-md py-3 sm:py-4 border-b border-slate-800/80' /* taste-skill-ignore: fixed nav overlay */
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Official Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/logos/logo-marvol.svg"
              alt="Marvol s. r. o. Logo"
              width={138}
              height={52}
              className="h-11 sm:h-12 w-auto max-w-[190px] object-contain group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-7 text-sm font-medium">
            {/* 1. "Fotovoltika" Hover Dropdown (Backward-compatible test alias: riesenia / dropdown-riesenia) */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('riesenia')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'riesenia' ? null : 'riesenia')}
                className={`flex items-center gap-1.5 py-2 min-h-[44px] transition-colors font-medium text-sm cursor-pointer whitespace-nowrap ${
                  isFotovoltikaActive ? 'text-amber-400 font-bold' : 'text-slate-200 hover:text-amber-400'
                }`}
                aria-expanded={activeDropdown === 'riesenia'}
                aria-haspopup="true"
                aria-controls="dropdown-riesenia"
                data-testid="dropdown-fotovoltika"
              >
                <span>Fotovoltika</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === 'riesenia' ? 'rotate-180 text-amber-400' : 'text-slate-400'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Flyout Menu Container with 8px Hover Bridge */}
              <div
                id="dropdown-riesenia"
                className={`absolute top-full left-0 pt-2 w-[400px] transition-[opacity,transform] duration-200 ease-out z-50 ${
                  activeDropdown === 'riesenia'
                    ? 'block opacity-100 translate-y-0 pointer-events-auto'
                    : 'hidden'
                }`}
                role="menu"
                aria-orientation="vertical"
              >
                <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-2.5 shadow-2xl shadow-black/80 space-y-1"> {/* taste-skill-ignore: flyout menu overlay */}
                  {FOTOVOLTIKA_ITEMS.map((item) => {
                    const colorStyles = SERVICE_COLOR_STYLES[item.badgeColor || 'amber'];
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="group flex items-start gap-3.5 p-3 rounded-xl border border-transparent hover:bg-slate-800/80 transition-all duration-150"
                        role="menuitem"
                      >
                        <div className={`w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center shrink-0 group-hover:scale-105 ${colorStyles.groupHoverBorder} group-hover:bg-slate-800 transition-all`}>
                          {renderIcon(item.icon)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-sm font-bold text-white ${colorStyles.groupHoverText} transition-colors`}>
                              {item.title}
                            </span>
                            {item.badge && (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${getBadgeClasses(
                                  item.badgeColor
                                )}`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-300 leading-snug mt-0.5 group-hover:text-slate-200">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2. "Služby" Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('sluzby')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'sluzby' ? null : 'sluzby')}
                className={`flex items-center gap-1.5 py-2 min-h-[44px] transition-colors font-medium text-sm cursor-pointer whitespace-nowrap ${
                  isSluzbyActive ? 'text-amber-400 font-bold' : 'text-slate-200 hover:text-amber-400'
                }`}
                aria-expanded={activeDropdown === 'sluzby'}
                aria-haspopup="true"
                aria-controls="dropdown-sluzby"
              >
                <span>Služby</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === 'sluzby' ? 'rotate-180 text-amber-400' : 'text-slate-400'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Flyout Menu Container with 8px Hover Bridge */}
              <div
                id="dropdown-sluzby"
                className={`absolute top-full left-0 pt-2 w-[420px] transition-[opacity,transform] duration-200 ease-out z-50 ${
                  activeDropdown === 'sluzby'
                    ? 'block opacity-100 translate-y-0 pointer-events-auto'
                    : 'hidden'
                }`}
                role="menu"
                aria-orientation="vertical"
              >
                <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-2.5 shadow-2xl shadow-black/80 space-y-1"> {/* taste-skill-ignore: flyout menu overlay */}
                  {SLUZBY_ITEMS.map((item) => {
                    const colorStyles = SERVICE_COLOR_STYLES[item.badgeColor || 'amber'];
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="group flex items-start gap-3.5 p-3 rounded-xl border border-transparent hover:bg-slate-800/80 transition-all duration-150"
                        role="menuitem"
                      >
                        <div className={`w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center shrink-0 group-hover:scale-105 ${colorStyles.groupHoverBorder} group-hover:bg-slate-800 transition-all`}>
                          {renderIcon(item.icon)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-sm font-bold text-white ${colorStyles.groupHoverText} transition-colors`}>
                              {item.title}
                            </span>
                            {item.badge && (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${getBadgeClasses(
                                  item.badgeColor
                                )}`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-300 leading-snug mt-0.5 group-hover:text-slate-200">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    );
                  })}

                  <div className="mt-2 pt-2 border-t border-slate-800/80 px-3 flex items-center justify-between text-[11px] text-slate-300"> {/* taste-skill-ignore: flyout menu divider */}
                    <span>Certifikované inštalácie:</span>
                    <Link
                      href="/elektroinstalacie-revizie"
                      onClick={() => setActiveDropdown(null)}
                      className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors font-medium text-slate-200 py-1"
                      role="menuitem"
                    >
                      <BoltIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>Elektroinštalácie &amp; Revízie →</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Realizácie */}
            <Link
              href="/realizacie"
              className={`inline-flex items-center min-h-[44px] transition-colors font-medium text-sm whitespace-nowrap ${
                isRealizacieActive ? 'text-amber-400 font-bold' : 'text-slate-200 hover:text-amber-400'
              }`}
            >
              Realizácie
            </Link>

            {/* 4. Kalkulačka úspory */}
            <Link
              href={getHashHref('#kalkulacka')}
              onClick={(e) => handleNavClick(e, '#kalkulacka')}
              className="text-slate-200 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 min-h-[44px] font-medium text-sm whitespace-nowrap"
            >
              <span>Kalkulačka úspory</span>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                Nové
              </span>
            </Link>

            {/* 5. Kontakt */}
            <Link
              href="/kontakt"
              className={`inline-flex items-center min-h-[44px] transition-colors font-medium text-sm whitespace-nowrap ${
                isKontaktActive ? 'text-amber-400 font-bold' : 'text-slate-200 hover:text-amber-400'
              }`}
            >
              Kontakt
            </Link>
          </div>

          {/* Right Action Controls: Tablet/Desktop CTA + Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center shrink-0">
              <Link
                data-ui="header-cta"
                href={getHashHref('#kalkulacka')}
                onClick={(e) => handleNavClick(e, '#kalkulacka')}
                className="relative group overflow-hidden rounded-xl px-4 lg:px-5 py-2.5 min-h-[44px] font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors active:scale-95 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <svg className="w-4 h-4 text-slate-950 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Nezáväzný návrh zdarma</span>
              </Link>
            </div>

            {/* Mobile menu trigger hamburger button */}
            <button
              ref={hamburgerBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer"
              aria-label="Otvoriť navigáciu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Over Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[55] transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-Over Drawer Panel — inert, aria-hidden, and invisible when closed so it is completely excluded from Tab order and screen readers */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        data-ui="mobile-drawer"
        inert={!mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        role="dialog"
        aria-modal={mobileMenuOpen ? 'true' : undefined}
        aria-label="Mobilné navigačné menu"
        className={`fixed inset-y-0 right-0 h-[100dvh] max-h-[100dvh] w-full max-w-sm sm:max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl z-[60] flex flex-col transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0 visible pointer-events-auto' : 'translate-x-full invisible pointer-events-none'
        }`} /* taste-skill-ignore: modal drawer overlay */
      >
        {/* Drawer Header */}
        <div className="shrink-0 px-4 py-3.5 sm:p-5 border-b border-slate-800 flex items-center justify-between"> {/* taste-skill-ignore: drawer header */}
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 min-h-[44px]">
            <img
              src="/logos/logo-marvol.svg"
              alt="Marvol s. r. o. Logo"
              width={118}
              height={45}
              className="h-9 w-auto max-w-[160px] object-contain"
            />
          </Link>
          <button
            ref={drawerCloseBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Zatvoriť navigáciu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 pb-10 space-y-3">
          {/* Accordion 1: Fotovoltika */}
          <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/60">
            <button
              type="button"
              onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-white hover:text-amber-400 min-h-[48px] cursor-pointer"
              aria-expanded={mobileSolutionsOpen}
            >
              <span className="flex items-center gap-2">
                <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Fotovoltika</span>
              </span>
              <svg
                className={`w-5 h-5 transition-transform duration-200 ${
                  mobileSolutionsOpen ? 'rotate-180 text-amber-400' : 'text-slate-400'
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileSolutionsOpen && (
              <div className="px-3 pb-3 space-y-1.5 border-t border-slate-800/60 pt-2.5"> {/* taste-skill-ignore: modal drawer accordion */}
                {FOTOVOLTIKA_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors min-h-[44px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-white leading-snug inline-flex items-center gap-2">
                        {renderIcon(item.icon, 'w-4 h-4')}
                        <span>{item.title}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${getBadgeClasses(
                            item.badgeColor
                          )}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-300 mt-1 leading-snug">{item.subtitle}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Accordion 2: Služby */}
          <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/60">
            <button
              type="button"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-white hover:text-amber-400 min-h-[48px] cursor-pointer"
              aria-expanded={mobileServicesOpen}
            >
              <span className="flex items-center gap-2">
                <WrenchIcon className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Odborné služby</span>
              </span>
              <svg
                className={`w-5 h-5 transition-transform duration-200 ${
                  mobileServicesOpen ? 'rotate-180 text-amber-400' : 'text-slate-400'
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileServicesOpen && (
              <div className="px-3 pb-3 space-y-1.5 border-t border-slate-800/60 pt-2.5"> {/* taste-skill-ignore: modal drawer accordion */}
                {SLUZBY_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors min-h-[44px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-white leading-snug inline-flex items-center gap-2">
                        {renderIcon(item.icon, 'w-4 h-4')}
                        <span>{item.title}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${getBadgeClasses(
                            item.badgeColor
                          )}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-300 mt-1 leading-snug">{item.subtitle}</div>
                  </Link>
                ))}
                <div className="pt-2 px-1 flex items-center justify-between text-xs text-slate-300 border-t border-slate-800/40"> {/* taste-skill-ignore: modal drawer divider */}
                  <Link
                    href="/elektroinstalacie-revizie"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-sky-300 transition-colors py-2 min-h-[44px] inline-flex items-center gap-1.5 text-slate-200 font-medium"
                  >
                    <BoltIcon className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Elektroinštalácie &amp; Revízie OPOS →</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Standalone Direct Link 1: Realizácie */}
          <Link
            href="/realizacie"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center p-3.5 rounded-xl font-bold text-sm transition-colors min-h-[48px] ${
              isRealizacieActive
                ? 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                : 'text-slate-200 hover:bg-slate-800 hover:text-amber-400'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Realizácie</span>
            </span>
          </Link>

          {/* Standalone Direct Link 2: Kalkulačka úspory */}
          <Link
            href={getHashHref('#kalkulacka')}
            onClick={(e) => handleNavClick(e, '#kalkulacka')}
            className="flex items-center justify-between p-3.5 rounded-xl font-bold text-sm text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors min-h-[48px]"
          >
            <span className="flex items-center gap-2.5">
              <BoltIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Kalkulačka úspory</span>
            </span>
            <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
              Nové
            </span>
          </Link>

          {/* Standalone Direct Link 3: Kontakt */}
          <Link
            href="/kontakt"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center p-3.5 rounded-xl font-bold text-sm text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors min-h-[48px]"
          >
            <span className="flex items-center gap-2.5">
              <MapPinIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Kontakt &amp; Sídlo spoločnosti</span>
            </span>
          </Link>
        </div>

        {/* Drawer Footer CTA */}
        <div className="shrink-0 px-4 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-slate-800 bg-slate-950 space-y-2"> {/* taste-skill-ignore: drawer footer */}
          <Link
            href={getHashHref('#kalkulacka')}
            onClick={(e) => handleNavClick(e, '#kalkulacka')}
            className="w-full text-center py-3 px-4 rounded-xl font-black text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-amber-500/20 min-h-[48px] flex items-center justify-center active:scale-[0.98] transition-colors cursor-pointer" /* taste-skill-ignore: drawer cta overlay */
          >
            Nezáväzný návrh ZDARMA
          </Link>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-300 px-1">
            <a
              href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
              className="text-amber-400 font-bold hover:underline flex items-center gap-1.5 min-h-[44px] whitespace-nowrap"
            >
              <svg className="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>{COMPANY_DETAILS.contact.phone}</span>
            </a>
            <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="hover:text-white flex items-center gap-1.5 min-h-[44px] whitespace-nowrap">
              <svg className="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>{COMPANY_DETAILS.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
