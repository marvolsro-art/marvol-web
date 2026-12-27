import React from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';

export const WhyUsSection: React.FC = () => {
  const pillars = [
    {
      metric: '25 rokov',
      title: 'Lineárna garancia výkonu panelov',
      description:
        'Montujeme monokryštalické panely a trojfázové hybridné striedače s dlhodobou zárukou výrobcu a overeným servisným zázemím.',
      tag: 'Komponenty s dlhodobou zárukou',
    },
    {
      metric: 'SIEA',
      title: 'Pomoc s vybavením dotácie bez chýb',
      description:
        'Skontrolujeme oprávnenosť zariadenia, technickú dokumentáciu a revíziu, aby žiadosť spĺňala podmienky SIEA. O schválení a poradí rezervácie rozhoduje SIEA.',
      tag: 'Zelená domácnostiam & podnikom',
    },
    {
      metric: '§ 24',
      title: 'Certifikovaní montážnici a revízni technici',
      description:
        'Každú inštaláciu realizuje náš vlastný tím s osvedčeniami MH SR a revíznym oprávnením podľa vyhlášky 508/2009 Z.z.',
      tag: 'Oficiálna revízna správa OPOS v cene',
    },
    {
      metric: '24/7',
      title: 'Diaľkový dohľad a rýchly servisný zásah',
      description:
        'Systém pripájame na cloudový monitoring. Pri odchýlke v sieti alebo na striedači vieme chybu diagnostikovať na diaľku a zasiahnuť včas.',
      tag: 'Monitoring výroby a technická podpora',
    },
  ];

  return (
    <section
      id="preco-my"
      aria-labelledby="preco-my-heading"
      className="py-14 sm:py-18 bg-slate-900 text-white relative scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Left-Aligned Header (no eyebrow pill; Requirement 9 exact heading) */}
        <ScrollReveal className="max-w-3xl space-y-3 text-left">
          <h2 id="preco-my-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Montujeme vlastnými ľuďmi, nie subdodávateľmi
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Za návrh, montáž na streche, zapojenie rozvádzača aj revíznu správu nesie zodpovednosť jeden tím s priamym kontaktom.
          </p>
        </ScrollReveal>

        {/* 4-Pillar Engineering Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {pillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.metric} delay={idx * 60}>
              <div className="bg-slate-950 p-6 sm:p-7 rounded-2xl flex flex-col justify-between h-full space-y-5 transition-colors hover:bg-slate-950/90">
                <div className="space-y-3">
                  <div className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums">
                    {pillar.metric}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-1">
                  <span className="text-sm font-semibold text-emerald-400">
                    {highlightZelenaDomacnostiam(pillar.tag)}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Trust Strip — plain text link only (Requirement 3: max 4 calc/inquiry CTA buttons) */}
        <div className="bg-slate-950 p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-slate-200">
            <strong className="text-white font-bold">Potrebujete prepočet pre váš objekt?</strong>{' '}
            Pripravíme nezáväzný technický návrh s možnosťou 3D simulácie oslnenia.
          </p>
          <a
            href="#kontakt"
            className="shrink-0 text-sm font-bold text-amber-400 hover:text-amber-300 underline underline-offset-4 transition-colors inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <span>Požiadať o nezáväzný návrh</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
