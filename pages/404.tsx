import React from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { COMPANY_DETAILS } from '@/constants/company';
import { HomeIcon, SunIcon, PhoneIcon } from '@/components/icons';

export default function Custom404() {
  return (
    <Layout
      title="Stránka sa nenašla (404) | Marvol s. r. o."
      description="Požadovaná stránka na webe Marvol s. r. o. neexistuje alebo bola presunutá. Pokračujte na domovskú stránku alebo si pozrite naše realizácie."
      noindex={true}
      omitSchema={true}
      isSubpage={true}
    >
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-bold">
            <span>Chyba 404</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Stránka sa nenašla
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Je nám ľúto, ale hľadaná adresa na webe neexistuje alebo bola presunutá. Môžete sa vrátiť na domovskú stránku alebo si prezrieť ukážky našich realizácií.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
            >
              <HomeIcon className="w-4 h-4 text-slate-950 shrink-0" />
              <span>Domovská stránka</span>
            </Link>

            <Link
              href="/realizacie"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 transition-colors"
            >
              <SunIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Naše realizácie</span>
            </Link>

            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-800 transition-colors"
            >
              <PhoneIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Kontakt</span>
            </Link>
          </div>

          <p className="text-xs text-slate-400 pt-4">
            Potrebujete poradiť? Zavolajte nám na{' '}
            <a
              href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
              className="text-amber-400 font-semibold hover:underline"
            >
              {COMPANY_DETAILS.contact.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </Layout>
  );
}
