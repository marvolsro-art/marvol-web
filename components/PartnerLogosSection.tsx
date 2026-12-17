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
 * Single static logo row (no marquee animation, no logo repetition).
 * Requirement 8 & Requirement 9 heading rewrite.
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

        {/* Single Static Row — Zero Animation, Zero Repetition */}
        <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {PARTNERS_ROW_1.map((partner) => (
            <li
              key={partner.id}
              className="h-16 sm:h-18 bg-white rounded-xl px-3 py-2.5 flex items-center justify-center"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={`Logo výrobcu ${partner.name}`}
                className="max-h-8 sm:max-h-9 max-w-[110px] w-auto h-auto object-contain"
                loading="lazy"
                decoding="async"
                width={110}
                height={36}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
