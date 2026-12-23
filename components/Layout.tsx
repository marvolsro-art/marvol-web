import React from 'react';
import Head from 'next/head';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { COMPANY_DETAILS, SITE_URL } from '@/constants/company';

const IS_PREVIEW_ENV = process.env.NEXT_PUBLIC_IS_PREVIEW === 'true';

const ORGANIZATION_SCHEMA = {
  '@type': ['LocalBusiness', 'ElectricalContractor'],
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY_DETAILS.legalName,
  legalName: COMPANY_DETAILS.legalName,
  alternateName: COMPANY_DETAILS.shortName,
  url: SITE_URL,
  logo: `${SITE_URL}/logos/logo-marvol.svg`,
  image: `${SITE_URL}/og.png`,
  description:
    'Fotovoltické elektrárne, batériové úložiská BESS a elektroinštalácie pre domácnosti a firmy.',
  telephone: COMPANY_DETAILS.contact.phoneClean,
  email: COMPANY_DETAILS.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_DETAILS.seat.street,
    addressLocality: COMPANY_DETAILS.seat.city,
    postalCode: COMPANY_DETAILS.seat.zip,
    addressCountry: COMPANY_DETAILS.seat.countryCode,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: COMPANY_DETAILS.geo.latitude,
    longitude: COMPANY_DETAILS.geo.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  vatID: COMPANY_DETAILS.tax.icDph,
  taxID: COMPANY_DETAILS.tax.dic,
  priceRange: '€€€',
  areaServed: [
    {
      '@type': 'Country',
      name: 'Slovakia',
    },
  ],
};

function stripContext(entity: object): object {
  const copy = { ...(entity as Record<string, unknown>) };
  delete copy['@context'];
  return copy;
}

export interface LayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  canonicalPath?: string;
  schema?: object | object[];
  isSubpage?: boolean;
  noindex?: boolean;
  omitSchema?: boolean;
  ogImage?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  title,
  description,
  canonicalPath,
  schema,
  isSubpage = true,
  noindex = false,
  omitSchema = false,
  ogImage = `${SITE_URL}/og.png`,
}) => {
  const fullCanonical = canonicalPath
    ? canonicalPath.startsWith('http')
      ? canonicalPath
      : `${SITE_URL}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : undefined;
  const shouldNoindex = noindex || IS_PREVIEW_ENV;
  const ogImageAlt = `${COMPANY_DETAILS.legalName} – Fotovoltické elektrárne a batériové úložiská BESS`;
  const ogImageType = /\.jpe?g(\?|$)/i.test(ogImage) ? 'image/jpeg' : 'image/png';

  const pageSchemaItems = schema
    ? (Array.isArray(schema) ? schema : [schema]).map(stripContext)
    : [];
  const combinedSchema = !omitSchema
    ? {
        '@context': 'https://schema.org',
        '@graph': [ORGANIZATION_SCHEMA, ...pageSchemaItems],
      }
    : undefined;

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-slate-950 flex flex-col overflow-x-clip w-full">
      <Head>
        <title key="title">{title}</title>
        <meta key="description" name="description" content={description} />

        {/* Indexation & Robots control */}
        <meta
          key="robots"
          name="robots"
          content={shouldNoindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}
        />

        {/* Open Graph / Social metadata */}
        <meta key="og:site_name" property="og:site_name" content={COMPANY_DETAILS.legalName} />
        <meta key="og:locale" property="og:locale" content="sk_SK" />
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={description} />
        {fullCanonical && <meta key="og:url" property="og:url" content={fullCanonical} />}
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:image" property="og:image" content={ogImage} />
        <meta key="og:image:type" property="og:image:type" content={ogImageType} />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta key="og:image:alt" property="og:image:alt" content={ogImageAlt} />

        {/* Twitter Card */}
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={title} />
        <meta key="twitter:description" name="twitter:description" content={description} />
        <meta key="twitter:image" name="twitter:image" content={ogImage} />
        <meta key="twitter:image:alt" name="twitter:image:alt" content={ogImageAlt} />

        {/* Canonical Link */}
        {fullCanonical && <link key="canonical" rel="canonical" href={fullCanonical} />}

        {/* Schema.org JSON-LD Structured Data */}
        {combinedSchema && (
          <script
            key="schema-jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
          />
        )}
      </Head>

      <a
        href="#hlavny-obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-3 focus:min-h-[44px] focus:inline-flex focus:items-center focus:rounded-xl focus:bg-amber-400 focus:text-slate-950 focus:font-black focus:text-sm focus:shadow-2xl"
      >
        Preskočiť na hlavný obsah
      </a>

      <Header />

      <main id="hlavny-obsah" tabIndex={-1} className={`flex-1 w-full focus:outline-none ${isSubpage ? 'pt-40 sm:pt-36 md:pt-36' : ''}`}>
        {children}
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default Layout;
