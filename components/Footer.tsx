import React from 'react';
import Link from 'next/link';
import { COMPANY_DETAILS } from '@/constants/company';
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  CheckIcon,
  LockClosedIcon,
  CookieIcon,
  HomeIcon,
  BuildingOfficeIcon,
  BatteryIcon,
  FileTextIcon,
  WrenchIcon,
  SunIcon,
  ShieldIcon,
  BoltIcon,
} from '@/components/icons';

export const Footer: React.FC = () => {
  return (
    <footer data-ui="footer" className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1: Brand & Statutory (lg:col-span-2 per § 3a Obch. zák. & § 4 zákona o DPH) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Link href="/" className="inline-block">
                <img
                  src="/logos/logo-marvol.svg"
                  alt="Marvol s. r. o."
                  width={132}
                  height={50}
                  className="h-10 sm:h-11 w-auto max-w-[190px] object-contain"
                />
              </Link>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Fotovoltické elektrárne, batériové úložiská BESS a elektroinštalačné služby s odbornými revíziami po celom Slovensku.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-200">
                {COMPANY_DETAILS.legalName} | {COMPANY_DETAILS.seat.fullAddress}
              </p>
              <p>
                IČO: {COMPANY_DETAILS.tax.ico} | DIČ: {COMPANY_DETAILS.tax.dic} | IČ DPH: {COMPANY_DETAILS.tax.icDph}
              </p>
              <p>
                {COMPANY_DETAILS.registry.legalNotice}
              </p>
              <p className="pt-1 text-slate-400">
                © {new Date().getFullYear()} {COMPANY_DETAILS.legalName}. Všetky práva vyhradené. • Autor webu:{' '}
                <a
                  href="mailto:mamachej@gmail.com"
                  className="text-slate-300 hover:text-amber-400 transition-colors underline underline-offset-2"
                >
                  Ing. Matej Machej
                </a>{' '}
                (
                <a
                  href="mailto:mamachej@gmail.com"
                  className="text-slate-300 hover:text-amber-400 transition-colors underline underline-offset-2"
                >
                  mamachej@gmail.com
                </a>
                )
              </p>
            </div>
          </div>

          {/* Col 2: Fotovoltika */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase text-white">Fotovoltika</h2>
            <ul className="space-y-0.5 text-xs text-slate-300">
              <li>
                <Link href="/fotovoltika-pre-domacnosti" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-amber-300 transition-colors">
                  <HomeIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Fotovoltika pre rodinné domy</span>
                </Link>
              </li>
              <li>
                <Link href="/fotovoltika-pre-firmy" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-orange-300 transition-colors">
                  <BuildingOfficeIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>Komerčná fotovoltika pre firmy</span>
                </Link>
              </li>
              <li>
                <Link href="/bateriove-uloziska-bess" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-emerald-300 transition-colors">
                  <BatteryIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Batériové úložiská BESS &amp; Wallbox</span>
                </Link>
              </li>
              <li>
                <Link href="/realizacie" className="inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 hover:text-amber-300 transition-colors">
                  Realizácie
                </Link>
              </li>
              <li>
                <Link href="/#kalkulacka" className="inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 hover:text-amber-300 transition-colors">
                  Kalkulačka úspory
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Odborné služby */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase text-white">Odborné služby</h2>
            <ul className="space-y-0.5 text-xs text-slate-300">
              <li>
                <Link href="/sluzby/navrh-projektu" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-violet-300 transition-colors">
                  <FileTextIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>Návrh projektu &amp; Projektovanie</span>
                </Link>
              </li>
              <li>
                <Link href="/sluzby/instalacia-montaz" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-amber-300 transition-colors">
                  <WrenchIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Montáž a inštalácia na kľúč</span>
                </Link>
              </li>
              <li>
                <Link href="/sluzby/konzultacie-poradenstvo" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-violet-300 transition-colors">
                  <SunIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>Konzultácie &amp; Energetický audit</span>
                </Link>
              </li>
              <li>
                <Link href="/sluzby/protipoziarna-ochrana-bezpecne-napatie" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-sky-300 transition-colors">
                  <ShieldIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Protipožiarna ochrana &amp; Safe DC</span>
                </Link>
              </li>
              <li>
                <Link href="/sluzby/revizie-dotacie" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-sky-300 transition-colors">
                  <FileTextIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Revízie &amp; Dotácie SIEA</span>
                </Link>
              </li>
              <li>
                <Link href="/elektroinstalacie-revizie" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] py-1 hover:text-sky-300 transition-colors">
                  <BoltIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Elektroinštalácie &amp; Revízie</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontakt & Certifikácie */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase text-white">Kontakt &amp; Právne info</h2>
            <ul className="space-y-0.5 text-xs text-slate-300">
              <li>
                <a
                  href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                  className="text-white font-bold hover:text-amber-400 transition-colors inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5 whitespace-nowrap"
                >
                  <PhoneIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{COMPANY_DETAILS.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_DETAILS.contact.email}`}
                  className="hover:text-amber-400 transition-colors inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5 whitespace-nowrap"
                >
                  <MailIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{COMPANY_DETAILS.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_DETAILS.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp konzultácia</span>
                </a>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="hover:text-amber-400 transition-colors inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5"
                >
                  <MapPinIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Kontakt &amp; Sídlo spoločnosti</span>
                </Link>
              </li>
              <li>
                <Link href="/ochrana-osobnych-udajov" className="text-amber-400 hover:underline inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5">
                  <LockClosedIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Ochrana osobných údajov (GDPR)</span>
                </Link>
              </li>
              <li>
                <Link href="/obchodne-podmienky" className="text-amber-400 hover:underline inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5">
                  <CheckIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Obchodné podmienky</span>
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('openCookieSettings'));
                    }
                  }}
                  className="hover:text-amber-400 transition-colors inline-flex items-center min-h-[44px] sm:min-h-[36px] py-1 gap-1.5 text-xs text-slate-300 cursor-pointer"
                  aria-label="Otvoriť nastavenia cookies"
                >
                  <CookieIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Nastavenia cookies</span>
                </button>
              </li>
              <li className="pt-2 text-[11px] text-slate-300 font-semibold flex items-center gap-1">
                <CheckIcon className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Fotovoltika, BESS a elektroinštalácie</span>
              </li>
              <li className="text-[11px] text-slate-300 font-semibold flex items-center gap-1">
                <CheckIcon className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Pomoc s vybavením dotácií <span className="text-emerald-400">Zelená domácnostiam</span> &amp; Zelená podnikom</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
