import React from 'react';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { SITE_URL } from '@/constants/company';

const TITLE = 'Všeobecné obchodné podmienky spoločnosti Marvol s. r. o.';
const FOOTER_LINE = 'Vo Vrútkach, deň zverejnenia na www.marvol.sk';

// Text prevzatý verne z návrhu VOP; údaje v hranatých zátvorkách sú na doplnenie.
const ARTICLES: { title: string; items: string[] }[] = [
  {
    title: '1. Úvodné ustanovenia',
    items: [
      '1.1 Tieto všeobecné obchodné podmienky (ďalej len „VOP") upravujú práva a povinnosti spoločnosti **Marvol s. r. o.**, so sídlom Chotárna 3394/6, 038 61 Vrútky, IČO: 53 060 091, DIČ: 2121255961, IČ DPH: SK2121255961 (platiteľ DPH od 1. 7. 2020), zapísanej v Obchodnom registri Okresného súdu Žilina, oddiel: Sro, vložka č. 74807/L (ďalej len „zhotoviteľ") a objednávateľa pri dodávke a montáži fotovoltických systémov, batériových úložísk, elektroinštalácií a súvisiacich služieb (ďalej len „dielo").',
      '1.2 Kontakt na zhotoviteľa: telefón +421 908 403 042, e-mail marvolsro@gmail.com, prevádzková doba pondelok až piatok 8:00 – 18:00.',
      '1.3 Objednávateľom je fyzická osoba – spotrebiteľ alebo právnická osoba / fyzická osoba – podnikateľ (ďalej len „objednávateľ"). Na vzťahy so spotrebiteľom sa vzťahujú aj ustanovenia zákona č. 108/2024 Z. z. o ochrane spotrebiteľa a Občianskeho zákonníka; na vzťahy s podnikateľom ustanovenia Obchodného zákonníka.',
      '1.4 Tieto VOP sú neoddeliteľnou súčasťou zmluvy o dielo, cenovej ponuky a objednávky. Odchylné dojednania v písomnej zmluve majú prednosť pred týmito VOP.',
    ],
  },
  {
    title: '2. Cenová ponuka a uzavretie zmluvy',
    items: [
      '2.1 Cenová ponuka zhotoviteľa je nezáväzná a platí [30] dní od jej vystavenia, ak v nej nie je uvedené inak. Orientačné ceny a výpočty na webovej stránke a v kalkulačke úspory nie sú záväznou ponukou; záväzná cena je uvedená v cenovej ponuke po obhliadke alebo v zmluve.',
      '2.2 Zmluva vzniká podpísaním zmluvy o dielo alebo písomným (aj e-mailovým) potvrdením objednávky zhotoviteľom. Objednávka objednávateľa je záväzná dňom jej doručenia zhotoviteľovi.',
      '2.3 Ak zhotoviteľ nemôže dodať celé dielo podľa objednávky, v potvrdení objednávky špecifikuje rozsah, ktorý dodať môže.',
    ],
  },
  {
    title: '3. Cena a platobné podmienky',
    items: [
      '3.1 Cena diela je dohodnutá v zmluve, resp. potvrdenej objednávke. [Doplniť, či sú ceny uvádzané s DPH alebo bez DPH.]',
      '3.2 Zhotoviteľ je oprávnený požadovať zálohu až do výšky [doplniť %] ceny diela na základe zálohovej faktúry so splatnosťou [3] dní. Doplatok ceny je splatný po odovzdaní diela na základe faktúry so splatnosťou [14] dní, ak nie je dohodnuté inak.',
      '3.3 V prípade omeškania s úhradou má zhotoviteľ právo na úrok z omeškania v zákonnej výške. Zhotoviteľ je oprávnený pozastaviť práce do úhrady splatných záväzkov objednávateľa.',
      '3.4 Vlastnícke právo k dodanému zariadeniu prechádza na objednávateľa úplným zaplatením ceny diela.',
    ],
  },
  {
    title: '4. Realizácia diela a súčinnosť objednávateľa',
    items: [
      '4.1 Termín realizácie je uvedený v zmluve, resp. potvrdení objednávky. Termín sa primerane predlžuje o dobu, počas ktorej objednávateľ neposkytol potrebnú súčinnosť, a o dobu nepriaznivých poveternostných podmienok znemožňujúcich bezpečnú montáž.',
      '4.2 Objednávateľ zabezpečí prístup na miesto realizácie, potrebné povolenia vlastníka nehnuteľnosti a pravdivé informácie o stave strechy, elektroinštalácie a odberného miesta.',
      '4.3 Súčasťou diela je, ak je tak dohodnuté, odborná prehliadka a odborná skúška (revízia) a odovzdanie dokumentácie k zariadeniu.',
    ],
  },
  {
    title: '5. Odovzdanie diela',
    items: [
      '5.1 Dielo sa považuje za odovzdané podpísaním odovzdávacieho protokolu alebo uvedením zariadenia do prevádzky, podľa toho, čo nastane skôr. Objednávateľ je povinný pri prevzatí skontrolovať rozsah a zjavné vady diela a uviesť ich v protokole.',
      '5.2 Drobné vady nebrániace užívaniu diela nie sú dôvodom na odmietnutie prevzatia; zhotoviteľ ich odstráni v dohodnutej lehote.',
    ],
  },
  {
    title: '6. Dotácie',
    items: [
      '6.1 Zhotoviteľ pomôže objednávateľovi s vybavením dotácie (napr. Zelená domácnostiam) prípravou technických podkladov a revíznej správy. Registráciu, rezerváciu prostriedkov aj úplnú žiadosť podáva objednávateľ ako domácnosť; o schválení a poradí rezervácie rozhoduje poskytovateľ dotácie (SIEA), ktorý príspevok vypláca priamo na účet objednávateľa. Zhotoviteľ negarantuje schválenie dotácie ani jej výšku.',
    ],
  },
  {
    title: '7. Záruka a reklamácie',
    items: [
      '7.1 Na dodané zariadenia platí záruka výrobcu podľa záručných podmienok výrobcu, najmenej však 24 mesiacov pri spotrebiteľovi. Na montážne práce poskytuje zhotoviteľ záruku [doplniť dĺžku, napr. 24 mesiacov] od odovzdania diela.',
      '7.2 Objednávateľ uplatní reklamáciu písomne alebo e-mailom na kontakty uvedené v bode 1.2, s popisom vady a dokladom o kúpe/realizácii. Zhotoviteľ reklamáciu spotrebiteľa vybaví najneskôr do 30 dní od jej uplatnenia, ak sa so spotrebiteľom nedohodne inak.',
      '7.3 Záruka sa nevzťahuje na vady spôsobené neodborným zásahom, nesprávnym používaním, živelnou udalosťou alebo bežným opotrebením. Záručná doba neplynie počas vybavovania reklamácie.',
    ],
  },
  {
    title: '8. Odstúpenie od zmluvy spotrebiteľom',
    items: [
      '8.1 Spotrebiteľ, ktorý uzavrel zmluvu na diaľku alebo mimo prevádzkových priestorov zhotoviteľa, má právo odstúpiť od zmluvy bez uvedenia dôvodu do 14 dní od jej uzavretia, resp. od prevzatia tovaru, podľa zákona č. 108/2024 Z. z.',
      '8.2 Ak spotrebiteľ požiadal o začatie poskytovania služby pred uplynutím lehoty na odstúpenie a služba bola úplne poskytnutá, právo na odstúpenie zaniká. Pri čiastočnom plnení spotrebiteľ uhradí pomernú časť ceny za plnenie poskytnuté do odstúpenia.',
      '8.3 Právo na odstúpenie sa nevzťahuje na tovar vyrobený podľa osobitných požiadaviek spotrebiteľa alebo tovar určený osobitne pre jedného spotrebiteľa.',
    ],
  },
  {
    title: '9. Ochrana osobných údajov',
    items: [
      '9.1 Osobné údaje objednávateľa spracúva zhotoviteľ v súlade s nariadením (EÚ) 2016/679 (GDPR) a zákonom č. 18/2018 Z. z. o ochrane osobných údajov, najmä na účel plnenia zmluvy a zákonných povinností. Podrobnosti sú uvedené v zásadách ochrany osobných údajov na webovej stránke zhotoviteľa.',
    ],
  },
  {
    title: '10. Záverečné ustanovenia',
    items: [
      '10.1 Právne vzťahy neupravené týmito VOP sa riadia právnym poriadkom Slovenskej republiky. Spotrebiteľ má právo obrátiť sa so sťažnosťou na Slovenskú obchodnú inšpekciu a využiť alternatívne riešenie sporov podľa zákona č. 391/2015 Z. z.',
      '10.2 Zhotoviteľ si vyhradzuje právo VOP meniť; pre objednávateľa je záväzné znenie účinné v čase uzavretia zmluvy.',
      '10.3 Tieto VOP nadobúdajú účinnosť dňom ich zverejnenia na webovej stránke www.marvol.sk.',
    ],
  },
];

function renderInline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="text-white">{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}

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
      title="Všeobecné obchodné podmienky | Marvol s.r.o."
      description="Všeobecné obchodné podmienky spoločnosti Marvol s. r. o. pre dodávku a montáž fotovoltických systémov, batériových úložísk a elektroinštalácií."
      canonicalPath="/obchodne-podmienky"
      schema={jsonLdSchema}
      isSubpage={true}
    >
      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <ol className="flex items-center space-x-2 text-xs text-slate-400">
          {breadcrumbs.map((item, index) => (
            <li key={item.href} className="flex items-center space-x-2">
              {index > 0 && <span className="text-slate-500">/</span>}
              {index === breadcrumbs.length - 1 ? (
                <span className="text-amber-400 font-semibold">{item.name}</span>
              ) : (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-300 space-y-8 w-full">
        <h1 className="text-3xl sm:text-4xl font-black text-white pb-4 break-words">{TITLE}</h1>

        {ARTICLES.map((article) => (
          <section key={article.title} className="space-y-4 text-sm leading-relaxed">
            <h2 className="text-xl font-bold text-white">{article.title}</h2>
            {article.items.map((item) => (
              <p key={item}>{renderInline(item)}</p>
            ))}
          </section>
        ))}

        <p className="text-sm text-slate-300 border-t border-slate-800 pt-8">{FOOTER_LINE}</p>
      </div>
    </Layout>
  );
}
