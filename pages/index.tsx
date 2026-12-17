import React from 'react';
import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { SubsidyBanner } from '@/components/SubsidyBanner';
import { PartnerLogosSection } from '@/components/PartnerLogosSection';
import { TargetAudienceSection } from '@/components/TargetAudienceSection';
import { ServicesSection } from '@/components/ServicesSection';
import { CalculatorSection } from '@/components/CalculatorSection';
import { ProcessSection } from '@/components/ProcessSection';
import { WhyUsSection } from '@/components/WhyUsSection';
import { ReferencesSection } from '@/components/ReferencesSection';
import { FAQSection, HOMEPAGE_FAQS } from '@/components/FAQSection';
import { ContactSection } from '@/components/ContactSection';
import { SITE_URL } from '@/constants/company';

const homepageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Marvol s.r.o.',
    description: 'Fotovoltické elektrárne a batériové úložiská BESS pre rodinné domy aj firmy.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'sk-SK',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
];

export default function Home() {
  return (
    <Layout
      title="Fotovoltické elektrárne & Batériové úložiská BESS | Marvol s.r.o."
      description="Fotovoltika pre rodinné domy a firmy od projektu po revíziu. Vybavíme štátne dotácie SIEA Zelená domácnostiam do 1 000 € (so zvýhodnením do 1 150 €) a Zelená podnikom."
      canonicalPath="/"
      schema={homepageSchema}
      isSubpage={false}
    >
      <Hero />
      <SubsidyBanner />
      <TargetAudienceSection />
      <ServicesSection />
      <CalculatorSection />
      <ProcessSection />
      <WhyUsSection />
      <ReferencesSection />
      <FAQSection />
      <PartnerLogosSection />
      <ContactSection />
    </Layout>
  );
}
