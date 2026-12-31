import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { SITE_URL } from '@/constants/company';
import { highlightZelenaDomacnostiam } from '@/lib/highlightSubsidy';
import vop from '@/lib/vop.json';

const TITLE = vop.title;
const FOOTER_LINE = vop.footer;
const ARTICLES: { title: string; items: string[] }[] = vop.articles;

export default function TermsAndConditions() {
  const breadcrumbs = [
    { name: 'Domov', href: '/' },
    { name: 'Obchodné podmienky', href: '/obchodne-podmienky' },
  ];

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Obchodné podmienky', item: `${SITE_URL}/obchodne-podmienky` },
    ],
  };

  return (
    <Layout
      title="Všeobecné obchodné podmienky | Marvol s. r. o."
      description="Všeobecné obchodné podmienky spoločnosti Marvol s. r. o. pre dodávku a montáž fotovoltických systémov, batériových úložísk a elektroinštalácií."
      canonicalPath="/obchodne-podmienky"
      schema={jsonLdSchema}
      isSubpage={true}
    >
      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1">
        <ol className="flex items-center space-x-2 text-xs text-slate-300">
          {breadcrumbs.map((item, index) => (
            <li key={item.href} className="flex items-center space-x-2">
              {index > 0 && <span aria-hidden="true" className="text-slate-400">/</span>}
              {index === breadcrumbs.length - 1 ? (
                <span aria-current="page" className="text-amber-400 font-semibold">{item.name}</span>
              ) : (
                <Link href={item.href} className="inline-flex items-center min-h-[44px] py-1 hover:text-white transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-300 space-y-8 w-full">
        <h1 className="text-3xl sm:text-4xl font-black text-white pb-4 break-words">{TITLE}</h1>

        <a
          href="/obchodne-podmienky.pdf"
          download
          className="inline-flex items-center min-h-[44px] gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors"
        >
          Stiahnuť PDF
        </a>

        {ARTICLES.map((article) => (
          <section key={article.title} className="space-y-4 text-sm leading-relaxed">
            <h2 className="text-xl font-bold text-white">{article.title}</h2>
            {article.items.map((item) => {
              const gdprPhrase = 'dokument o ochrane osobných údajov';
              if (item.includes(gdprPhrase)) {
                const [before, after] = item.split(gdprPhrase);
                return (
                  <p key={item}>
                    {highlightZelenaDomacnostiam(before)}
                    <Link
                      href="/ochrana-osobnych-udajov"
                      className="text-amber-400 underline hover:text-amber-300 font-semibold transition-colors"
                    >
                      {gdprPhrase}
                    </Link>
                    {highlightZelenaDomacnostiam(after)}
                  </p>
                );
              }
              return <p key={item}>{highlightZelenaDomacnostiam(item)}</p>;
            })}
          </section>
        ))}

        <p className="text-sm text-slate-300 border-t border-slate-800 pt-8">{FOOTER_LINE}</p>
      </div>
    </Layout>
  );
}
