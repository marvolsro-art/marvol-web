import React from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

export interface PartnerLogo {
  id: string;
  name: string;
  logo: string;
}

export const PARTNERS_ROW_1: PartnerLogo[] = [
  { id: 'solinteg', name: 'Solinteg', logo: '/logos/partners/solinteg.svg' },
  { id: 'goodwe', name: 'GoodWe', logo: '/logos/partners/goodwe.svg' },
  { id: 'pylontech', name: 'Pylontech', logo: '/logos/partners/pylontech.svg' },
  { id: 'sungrow', name: 'Sungrow', logo: '/logos/partners/sungrow.svg' },
  { id: 'aiko', name: 'AIKO Solar', logo: '/logos/partners/aiko.svg' },
  { id: 'ja-solar', name: 'JA Solar', logo: '/logos/partners/ja-solar.svg' },
  { id: 'jinko', name: 'Jinko Solar', logo: '/logos/partners/jinko.png' },
  { id: 'longi', name: 'LONGi Solar', logo: '/logos/partners/longi.png' },
];

export const PARTNERS_ROW_2: PartnerLogo[] = [
  { id: 'trina', name: 'Trina Solar', logo: '/logos/partners/trina-solar.svg' },
  { id: 'alumero', name: 'Alumero', logo: '/logos/partners/alumero.svg' },
  { id: 'krajiczech', name: 'Krajiczech', logo: '/logos/partners/krajiczech.png' },
  { id: 'schrack', name: 'Schrack Technik', logo: '/logos/partners/schrack.svg' },
  { id: 'baywa', name: 'BayWa r.e.', logo: '/logos/partners/baywa.svg' },
  { id: 'krannich', name: 'Krannich Solar', logo: '/logos/partners/krannich.svg' },
  { id: 'memodo', name: 'Memodo', logo: '/logos/partners/memodo.svg' },
  { id: 'hagard-hal', name: 'Hagard:Hal', logo: '/logos/partners/hagard-hal.png' },
];

/**
 * Infinite smooth marquee logo strip for partner brands.
 */
export const PartnerLogosSection: React.FC = () => {
  return (
    <section
      id="partneri"
      aria-labelledby="partneri-heading"
      className="py-12 sm:py-16 bg-slate-900 text-white relative scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header (no eyebrow pill; alternates with centered FAQ & Contact) */}
        <ScrollReveal className="max-w-2xl mb-8 sm:mb-10 space-y-2.5 text-left">
          <h2 id="partneri-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Panely a striedače, ktoré montujeme
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Pre domy aj firmy dodávame overené panely, hybridné striedače a batérie so zabezpečeným záručným servisom v EÚ.
          </p>
        </ScrollReveal>

        {/* Infinite Smooth Marquee Strip with Edge Fade */}
        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-slate-900 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-slate-900 to-transparent"
          />

          <div className="animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full">
            <ul className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:grid motion-reduce:w-full motion-reduce:grid-cols-2 motion-reduce:sm:grid-cols-4 motion-reduce:lg:grid-cols-8 motion-reduce:pr-0">
              {PARTNERS_ROW_1.map((partner) => (
                <li
                  key={partner.id}
                  className="h-16 sm:h-18 w-[144px] sm:w-[152px] shrink-0 motion-reduce:w-auto bg-white rounded-xl px-3 py-2.5 flex items-center justify-center"
                  title={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt={`Logo výrobcu ${partner.name}`}
                    className="max-h-8 sm:max-h-9 max-w-[110px] w-auto h-auto object-contain"
                    loading="eager"
                    decoding="sync"
                    width={110}
                    height={36}
                  />
                </li>
              ))}
            </ul>

            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:hidden"
            >
              {PARTNERS_ROW_1.map((partner) => (
                <li
                  key={`${partner.id}-dup`}
                  className="h-16 sm:h-18 w-[144px] sm:w-[152px] shrink-0 bg-white rounded-xl px-3 py-2.5 flex items-center justify-center"
                  title={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt=""
                    className="max-h-8 sm:max-h-9 max-w-[110px] w-auto h-auto object-contain"
                    loading="eager"
                    decoding="sync"
                    width={110}
                    height={36}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
