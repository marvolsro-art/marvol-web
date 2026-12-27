import React, { useState } from 'react';
import Link from 'next/link';
import { COMPANY_DETAILS } from '@/constants/company';
import { CheckIcon, ShieldIcon } from '@/components/icons';
import { ScrollReveal } from '@/components/ScrollReveal';

const PHONE_REGEX = /^[+0-9\s-]{9,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [gdprConsent, setGdprConsent] = useState<boolean>(false);
  const [bUrl, setBUrl] = useState<string>('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'fotovoltika-dom',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Prosím, zadajte vaše platné meno a priezvisko (aspoň 2 znaky).');
      return;
    }

    const trimmedPhone = formData.phone.trim();
    if (!PHONE_REGEX.test(trimmedPhone)) {
      setErrorMsg('Prosím, zadajte platné telefónne číslo (napr. +421 900 123 456).');
      return;
    }

    const trimmedEmail = formData.email.trim();
    if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Prosím, zadajte platnú e-mailovú adresu (napr. meno@domena.sk).');
      return;
    }

    if (!gdprConsent) {
      setErrorMsg('Pre odoslanie dopytu musíte potvrdiť súhlas so spracovaním osobných údajov.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail || undefined,
          service: formData.service,
          message: formData.message.trim() || undefined,
          source: 'contact_section',
          b_url: bUrl,
        }),
      });

      let data: { success?: boolean; emailSent?: boolean; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok && data.success && data.emailSent !== false) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.message ||
            `Dopyt sa nepodarilo elektronicky odoslať. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`
        );
      }
    } catch {
      setErrorMsg(
        `Nastala chyba spojenia so serverom. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="kontakt"
      aria-labelledby="kontakt-heading"
      className="py-14 sm:py-18 bg-slate-950 text-white relative scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header (Eyebrow Pill #3 of max 3) */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="inline-block text-amber-400 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
            Kontaktujte nás
          </span>
          <h2 id="kontakt-heading" className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Bezplatná konzultácia a obhliadka
          </h2>
          <p className="text-slate-300 text-base">
            Napíšte nám alebo zavolajte. Pripravíme technický návrh a orientačný rozpočet pre vašu strechu či prevádzku.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Plain Structured Contact List (no 4 icon-box cards — Requirement 10) */}
          <div data-ui="contact-info" className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-white">Marvol s. r. o.</h3>
              <p className="text-base text-slate-300 leading-relaxed">
                Realizujeme fotovoltické elektrárne, batériové úložiská BESS a elektroinštalácie po celom Slovensku.
              </p>
            </div>

            <dl className="divide-y divide-slate-800 text-sm" /* taste-skill-ignore: semantic contact table list */>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-400 font-medium">Telefón</dt>
                <dd className="sm:text-right">
                  <a
                    href={`tel:${COMPANY_DETAILS.contact.phoneClean}`}
                    className="font-bold text-white hover:text-amber-400 transition-colors whitespace-nowrap"
                  >
                    {COMPANY_DETAILS.contact.phone}
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-400 font-medium">E-mail</dt>
                <dd className="sm:text-right">
                  <a
                    href={`mailto:${COMPANY_DETAILS.contact.email}`}
                    className="font-bold text-white hover:text-amber-400 transition-colors"
                  >
                    {COMPANY_DETAILS.contact.email}
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-400 font-medium">Adresa</dt>
                <dd className="sm:text-right text-slate-200">
                  <span className="block font-semibold text-white">
                    {COMPANY_DETAILS.seat.street}, {COMPANY_DETAILS.seat.zip} {COMPANY_DETAILS.seat.city}
                  </span>
                  <span className="block text-xs text-slate-400 mt-0.5">
                    IČO: {COMPANY_DETAILS.tax.ico} · DIČ: {COMPANY_DETAILS.tax.dic}
                  </span>
                  <span className="block text-xs text-slate-400">
                    OR OS Žilina, odd. Sro, vl. č. {COMPANY_DETAILS.registry.insertNumber}
                  </span>
                </dd>
              </div>

              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-400 font-medium">Otváracie hodiny</dt>
                <dd className="sm:text-right text-slate-200">
                  <span className="block font-semibold text-emerald-400">
                    {COMPANY_DETAILS.contact.businessHours.workdays}
                  </span>
                  <span className="block text-xs text-slate-400 mt-0.5">
                    Odpovedáme do 48 hodín
                  </span>
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <ShieldIcon className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-emerald-400">Fotovoltika, BESS a elektroinštalácie</strong> – pomoc s vybavením dotácií <span className="text-emerald-400">Zelená domácnostiam</span> &amp; Zelená podnikom
              </span>
            </div>
          </div>

          {/* Right Column: Contact Form (CTA #4 of 4 homepage inquiry CTAs) */}
          <div data-ui="contact-form" className="lg:col-span-7 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl">
            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-8 rounded-2xl text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-slate-950 font-black mx-auto">
                  <CheckIcon className="w-7 h-7 text-slate-950" />
                </div>
                <h3 className="text-2xl font-black text-white">Správa bola úspešne odoslaná</h3>
                <p className="text-slate-300 text-sm">
                  Ďakujeme za záujem o služby spoločnosti <strong>Marvol s. r. o.</strong> Náš technik vás bude kontaktovať do 48 hodín.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Nezáväzný dopyt a konzultácia
                </h3>

                {errorMsg && (
                  <div
                    role="alert"
                    className="bg-rose-500/10 border border-rose-500/30 p-3.5 rounded-xl text-xs text-rose-200 space-y-2"
                  >
                    <p>{errorMsg}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-rose-100 font-semibold">
                      <a href={`tel:${COMPANY_DETAILS.contact.phoneClean}`} className="underline hover:text-amber-300 whitespace-nowrap">
                        {COMPANY_DETAILS.contact.phone}
                      </a>
                      <a href={`mailto:${COMPANY_DETAILS.contact.email}`} className="underline hover:text-amber-300">
                        {COMPANY_DETAILS.contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Honeypot anti-spam field */}
                <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
                  <label htmlFor="contact-b-url">Nevyplňujte toto pole</label>
                  <input
                    type="text"
                    name="b_url"
                    id="contact-b-url"
                    value={bUrl}
                    onChange={(e) => setBUrl(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-200 mb-1.5">
                      Meno a priezvisko <span className="text-amber-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ján Novák"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-200 mb-1.5">
                      Telefónne číslo <span className="text-amber-400">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+421 900 123 456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-200 mb-1.5">
                      E-mailová adresa <span className="font-normal text-slate-300">(nepovinné)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="jan.novak@priklad.sk"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold text-slate-200 mb-1.5">
                      Požadovaná služba <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full min-h-[48px] bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white focus:border-amber-400 transition-colors appearance-none pr-10 cursor-pointer"
                      >
                        <option value="fotovoltika-dom">Fotovoltika pre rodinný dom</option>
                        <option value="fotovoltika-firma">Fotovoltika pre firmu / objekt</option>
                        <option value="baterie">Batériové úložisko BESS &amp; Wallbox</option>
                        <option value="elektro">Elektroinštalácie &amp; Revízie</option>
                        <option value="vseobecny-kontakt">Všeobecný dopyt / Iné</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-300" aria-hidden="true">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-200 mb-1.5">
                    Poznámka / detaily nehnuteľnosti <span className="font-normal text-slate-300">(nepovinné)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Uveďte typ strechy, odhadovanú spotrebu alebo lokalitu..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-slate-400 focus:border-amber-400 transition-colors"
                  ></textarea>
                </div>

                <div className="flex items-start gap-2.5 min-h-[44px]">
                  <input
                    type="checkbox"
                    id="gdpr-contact"
                    required
                    checked={gdprConsent}
                    onChange={(e) => setGdprConsent(e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-amber-400 rounded cursor-pointer shrink-0"
                  />
                  <label htmlFor="gdpr-contact" className="text-xs text-slate-300 leading-snug cursor-pointer select-none">
                    Súhlasím so spracovaním osobných údajov spoločnosťou Marvol s. r. o. podľa{' '}
                    <Link href="/ochrana-osobnych-udajov" target="_blank" className="text-amber-400 underline hover:text-amber-300">
                      Zásad GDPR
                    </Link>{' '}
                    pre účely vypracovania cenovej ponuky. <span className="text-amber-400">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 min-h-[48px] rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors text-base disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? 'Odosielam dopyt...' : 'Odoslať dopyt na obhliadku zdarma'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
