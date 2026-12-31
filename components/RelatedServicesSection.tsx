import React from 'react';
import Link from 'next/link';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';
import { getServiceMetaByHref, SERVICE_COLOR_STYLES } from '@/lib/serviceColors';

export interface RelatedServiceLink {
  href: string;
  badge: string;
  title: string;
  description: string;
}

interface RelatedServicesSectionProps {
  items: [RelatedServiceLink, RelatedServiceLink, RelatedServiceLink];
}

export const RelatedServicesSection: React.FC<RelatedServicesSectionProps> = ({ items }) => {
  return (
    <section
      aria-labelledby="related-services-heading"
      className="py-16 bg-slate-950 border-t border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <span className="text-amber-400 text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 inline-block">
            Nadväzujúce riešenia
          </span>
          <h2 id="related-services-heading" className="text-2xl sm:text-3xl font-black text-white">
            Súvisiace služby a riešenia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => {
            const { color, icon: ServiceIcon } = getServiceMetaByHref(item.href);
            const styles = SERVICE_COLOR_STYLES[color];
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`bg-slate-900/70 border ${styles.cardBorder} rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors group`}
              >
                <div className="space-y-2.5">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${styles.badge} inline-flex items-center gap-1.5`}>
                    <ServiceIcon className={`w-3.5 h-3.5 ${styles.icon} shrink-0`} />
                    <span>{highlightZelenaDomacnostiam(item.badge)}</span>
                  </span>
                  <h3 className={`text-lg font-black text-white ${styles.groupHoverText} transition-colors`}>
                    {highlightZelenaDomacnostiam(item.title)}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {highlightZelenaDomacnostiam(item.description)}
                  </p>
                </div>
                <span className="text-sm font-bold text-amber-400 group-hover:text-amber-300 inline-flex items-center gap-1.5">
                  <span>Prejsť na službu</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RelatedServicesSection;
