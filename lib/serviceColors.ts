import React from 'react';
import {
  HomeIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  BoltIcon,
  CarIcon,
  FileTextIcon,
  WrenchIcon,
  ShieldIcon,
  SunIcon,
} from '@/components/icons';

/**
 * Farebný systém podľa služieb (rozhodnutie 27. 12. 2026):
 * - Fotovoltika pre domy: amber (hlavná služba, zároveň farba CTA)
 * - Fotovoltika pre firmy: orange
 * - Batériové úložiská BESS: emerald (zároveň úspora a „Zelená domácnostiam“)
 * - Elektroinštalácie a revízie: sky
 * - Wallbox a nabíjanie EV: teal
 * - Konzultácie a návrh projektu: violet
 */
export type ServiceColor = 'amber' | 'orange' | 'emerald' | 'sky' | 'teal' | 'violet';

export interface ServiceColorTokens {
  icon: string;
  iconLight: string;
  badge: string;
  badgeLight: string;
  iconBox: string;
  cardBorder: string;
  panelBorder: string;
  groupHoverBorder: string;
  groupHoverText: string;
  hoverText: string;
  dot: string;
  tabActive: string;
  tabInactive: string;
}

export const SERVICE_COLOR_STYLES: Record<ServiceColor, ServiceColorTokens> = {
  amber: {
    icon: 'text-amber-400',
    iconLight: 'text-amber-800',
    badge: 'bg-amber-400/10 text-amber-300 border-amber-400/30',
    badgeLight: 'bg-amber-100 text-amber-900 border-amber-300',
    iconBox: 'bg-amber-400/10 border-amber-400/25 text-amber-400',
    cardBorder: 'border-amber-400/20 hover:border-amber-400/50',
    panelBorder: 'border-amber-400/25',
    groupHoverBorder: 'group-hover:border-amber-400/45',
    groupHoverText: 'group-hover:text-amber-300',
    hoverText: 'hover:text-amber-300',
    dot: 'bg-amber-400',
    tabActive: 'bg-amber-400/15 text-white border-amber-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900 hover:text-white',
  },
  orange: {
    icon: 'text-orange-400',
    iconLight: 'text-orange-800',
    badge: 'bg-orange-400/10 text-orange-300 border-orange-400/30',
    badgeLight: 'bg-orange-100 text-orange-900 border-orange-300',
    iconBox: 'bg-orange-400/10 border-orange-400/25 text-orange-400',
    cardBorder: 'border-orange-400/20 hover:border-orange-400/50',
    panelBorder: 'border-orange-400/25',
    groupHoverBorder: 'group-hover:border-orange-400/45',
    groupHoverText: 'group-hover:text-orange-300',
    hoverText: 'hover:text-orange-300',
    dot: 'bg-orange-400',
    tabActive: 'bg-orange-400/15 text-white border-orange-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-orange-400/50 hover:bg-slate-900 hover:text-white',
  },
  emerald: {
    icon: 'text-emerald-400',
    iconLight: 'text-emerald-800',
    badge: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
    badgeLight: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    iconBox: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-400',
    cardBorder: 'border-emerald-400/20 hover:border-emerald-400/50',
    panelBorder: 'border-emerald-400/25',
    groupHoverBorder: 'group-hover:border-emerald-400/45',
    groupHoverText: 'group-hover:text-emerald-300',
    hoverText: 'hover:text-emerald-300',
    dot: 'bg-emerald-400',
    tabActive: 'bg-emerald-400/15 text-white border-emerald-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-400/50 hover:bg-slate-900 hover:text-white',
  },
  sky: {
    icon: 'text-sky-400',
    iconLight: 'text-sky-800',
    badge: 'bg-sky-400/10 text-sky-300 border-sky-400/30',
    badgeLight: 'bg-sky-100 text-sky-900 border-sky-300',
    iconBox: 'bg-sky-400/10 border-sky-400/25 text-sky-400',
    cardBorder: 'border-sky-400/20 hover:border-sky-400/50',
    panelBorder: 'border-sky-400/25',
    groupHoverBorder: 'group-hover:border-sky-400/45',
    groupHoverText: 'group-hover:text-sky-300',
    hoverText: 'hover:text-sky-300',
    dot: 'bg-sky-400',
    tabActive: 'bg-sky-400/15 text-white border-sky-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-sky-400/50 hover:bg-slate-900 hover:text-white',
  },
  teal: {
    icon: 'text-teal-400',
    iconLight: 'text-teal-800',
    badge: 'bg-teal-400/10 text-teal-300 border-teal-400/30',
    badgeLight: 'bg-teal-100 text-teal-900 border-teal-300',
    iconBox: 'bg-teal-400/10 border-teal-400/25 text-teal-400',
    cardBorder: 'border-teal-400/20 hover:border-teal-400/50',
    panelBorder: 'border-teal-400/25',
    groupHoverBorder: 'group-hover:border-teal-400/45',
    groupHoverText: 'group-hover:text-teal-300',
    hoverText: 'hover:text-teal-300',
    dot: 'bg-teal-400',
    tabActive: 'bg-teal-400/15 text-white border-teal-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-teal-400/50 hover:bg-slate-900 hover:text-white',
  },
  violet: {
    icon: 'text-violet-400',
    iconLight: 'text-violet-800',
    badge: 'bg-violet-400/10 text-violet-300 border-violet-400/30',
    badgeLight: 'bg-violet-100 text-violet-900 border-violet-300',
    iconBox: 'bg-violet-400/10 border-violet-400/25 text-violet-400',
    cardBorder: 'border-violet-400/20 hover:border-violet-400/50',
    panelBorder: 'border-violet-400/25',
    groupHoverBorder: 'group-hover:border-violet-400/45',
    groupHoverText: 'group-hover:text-violet-300',
    hoverText: 'hover:text-violet-300',
    dot: 'bg-violet-400',
    tabActive: 'bg-violet-400/15 text-white border-violet-400',
    tabInactive: 'bg-slate-950 text-slate-300 border-slate-800 hover:border-violet-400/50 hover:bg-slate-900 hover:text-white',
  },
};

export interface ServiceRouteMeta {
  color: ServiceColor;
  icon: React.ComponentType<{ className?: string }>;
}

export function getServiceMetaByHref(href: string): ServiceRouteMeta {
  switch (href) {
    case '/fotovoltika-pre-domacnosti':
      return { color: 'amber', icon: HomeIcon };
    case '/sluzby/instalacia-montaz':
      return { color: 'amber', icon: WrenchIcon };
    case '/fotovoltika-pre-firmy':
      return { color: 'orange', icon: BuildingOfficeIcon };
    case '/bateriove-uloziska-bess':
      return { color: 'emerald', icon: BatteryIcon };
    case '/elektroinstalacie-revizie':
      return { color: 'sky', icon: BoltIcon };
    case '/sluzby/revizie-dotacie':
      return { color: 'sky', icon: FileTextIcon };
    case '/sluzby/protipoziarna-ochrana-bezpecne-napatie':
      return { color: 'sky', icon: ShieldIcon };
    case '/sluzby/navrh-projektu':
      return { color: 'violet', icon: FileTextIcon };
    case '/sluzby/konzultacie-poradenstvo':
      return { color: 'violet', icon: SunIcon };
    case '#wallbox':
      return { color: 'teal', icon: CarIcon };
    default:
      return { color: 'amber', icon: SunIcon };
  }
}
