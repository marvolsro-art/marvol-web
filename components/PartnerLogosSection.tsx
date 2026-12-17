import React from 'react';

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

export const PartnerLogosSection: React.FC = () => {
  return (
    <section id="partneri" className="py-20 sm:py-24 bg-slate-950 text-white relative overflow-hidden content-auto scroll-mt-36 sm:scroll-mt-40 md:scroll-mt-44">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-sm font-semibold text-amber-400 mb-2">
            Komponenty, s ktorými pracujeme
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
            Výrobcovia a dodávatelia v našich inštaláciách
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Pre rodinné domy aj firemné fotovoltické inštalácie používame panely, striedače, batérie, montážne systémy a elektroinštalačný materiál od nasledujúcich výrobcov a veľkoobchodných dodávateľov.
          </p>
        </div>
      </div>

      {/* Dual Marquee Slider: 100% Full Width of Screen (Zero Horizontal Margins) */}
      <div className="w-full space-y-4 sm:space-y-6">
        {/* Track 1: Gliding Left */}
        <div className="relative w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"> {/* taste-skill-ignore */}
          <div className="flex w-max animate-marquee gap-3 sm:gap-6 items-center">
            {[...PARTNERS_ROW_1, ...PARTNERS_ROW_1, ...PARTNERS_ROW_1].map((partner, idx) => (
              <div
                key={`${partner.id}-row1-${idx}`}
                className="w-32 sm:w-48 h-14 sm:h-20 bg-white rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-3.5 flex items-center justify-center shrink-0 border border-slate-200 transition-transform active:scale-95 sm:hover:scale-105"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-7 sm:max-h-12 max-w-[95px] sm:max-w-[145px] w-auto h-auto object-contain"
                  loading="lazy"
                  decoding="async"
                  width={145}
                  height={48}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Gliding Right */}
        <div className="relative w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"> {/* taste-skill-ignore */}
          <div className="flex w-max animate-marquee-reverse gap-3 sm:gap-6 items-center">
            {[...PARTNERS_ROW_2, ...PARTNERS_ROW_2, ...PARTNERS_ROW_2].map((partner, idx) => (
              <div
                key={`${partner.id}-row2-${idx}`}
                className="w-32 sm:w-48 h-14 sm:h-20 bg-white rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-3.5 flex items-center justify-center shrink-0 border border-slate-200 transition-transform active:scale-95 sm:hover:scale-105"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-7 sm:max-h-12 max-w-[95px] sm:max-w-[145px] w-auto h-auto object-contain"
                  loading="lazy"
                  decoding="async"
                  width={145}
                  height={48}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
