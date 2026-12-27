import React from 'react';
import Link from 'next/link';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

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
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-slate-900/70 border border-slate-800 hover:border-amber-400/40 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div className="space-y-2.5">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block">
                  {highlightZelenaDomacnostiam(item.badge)}
                </span>
                <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors">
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedServicesSection;
