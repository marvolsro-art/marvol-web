import React from 'react';
import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { ModelSubsidySection } from '@/components/ModelSubsidySection';
import { TargetAudienceSection } from '@/components/TargetAudienceSection';
import { SolarEnergyFlowSection } from '@/components/SolarEnergyFlowSection';
import { ServicesSection } from '@/components/ServicesSection';
import { CalculatorSection } from '@/components/CalculatorSection';
import { ReferencesSection } from '@/components/ReferencesSection';
import { ProcessSection } from '@/components/ProcessSection';
import { WhyUsSection } from '@/components/WhyUsSection';
import { FAQSection, HOMEPAGE_FAQS } from '@/components/FAQSection';
import { PartnerLogosSection } from '@/components/PartnerLogosSection';
import { ContactSection } from '@/components/ContactSection';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';

const homepageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: COMPANY_DETAILS.legalName,
    description: 'Fotovoltické elektrárne a batériové úložiská BESS pre rodinné domy aj firmy.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'sk-SK',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/#service-fotovoltika`,
    name: 'Návrh, montáž a revízia fotovoltických elektrární a batériových úložísk BESS',
    serviceType: 'Fotovoltické elektrárne a elektroinštalácie',
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Slovakia',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fotovoltické a elektroinštalačné služby',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Fotovoltika pre rodinné domy',
            url: `${SITE_URL}/fotovoltika-pre-domacnosti`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Fotovoltika pre firmy a priemysel',
            url: `${SITE_URL}/fotovoltika-pre-firmy`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Batériové úložiská BESS a Wallbox',
            url: `${SITE_URL}/bateriove-uloziska-bess`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Elektroinštalácie a revízie OPOS',
            url: `${SITE_URL}/elektroinstalacie-revizie`,
          },
        },
      ],
    },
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
      title="Fotovoltické elektrárne a batérie BESS | Marvol s. r. o."
      description="Fotovoltika na kľúč pre domy a firmy, batérie BESS a revízie OPOS. Pomoc s dotáciou Zelená domácnostiam do 1 000 € (so zvýhodnením do 1 150 €) a pre firmy."
      canonicalPath="/"
      schema={homepageSchema}
      isSubpage={false}
    >
      <Hero />
      <ModelSubsidySection />
      <TargetAudienceSection />
      <SolarEnergyFlowSection />
      <ServicesSection />
      <CalculatorSection />
      <ReferencesSection />
      <ProcessSection />
      <WhyUsSection />
      <FAQSection />
      <PartnerLogosSection />
      <ContactSection />
    </Layout>
  );
}
