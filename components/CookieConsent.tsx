import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CookieIcon, ShieldIcon } from '@/components/icons';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  type StoredCookieConsent,
  clearAnalyticsCookies,
  readValidCookieConsent,
  setAnalyticsDisabledFlag,
  updateGtagConsent,
} from '@/lib/gtag';

export type CookiePreferences = StoredCookieConsent;

export interface CookieDeclaration {
  name: string;
  provider: string;
  category: 'necessary' | 'preferences' | 'analytics' | 'marketing';
  categoryLabel: string;
  purpose: string;
  duration: string;
  type: 'Local Storage' | 'HTTP Cookie';
}

export const COOKIE_DECLARATIONS: CookieDeclaration[] = [
  {
    name: 'marvol_cookie_consent',
    provider: 'Marvol s. r. o. (marvol.sk)',
    category: 'necessary',
    categoryLabel: 'Nevyhnutné',
    purpose: 'Ukladá stav a voľbu súhlasu používateľa so súbormi cookies podľa GDPR a Zákona o elektronických komunikáciách.',
    duration: '12 mesiacov',
    type: 'Local Storage',
  },
  {
    name: 'marvol_calc_state',
    provider: 'Marvol s. r. o. (marvol.sk)',
    category: 'preferences',
    categoryLabel: 'Preferenčné',
    purpose: 'Uchováva navolené parametre vo fotovoltickej kalkulačke pri prechádzaní podstránkami.',
    duration: 'Relácia (Session)',
    type: 'Local Storage',
  },
  {
    name: '_ga',
    provider: 'Google LLC (Google Analytics 4)',
    category: 'analytics',
    categoryLabel: 'Analytické',
    purpose: 'Rozlíšenie jedinečných používateľov a anonymných relácií pre štatistiky návštevnosti webu.',
    duration: '2 roky',
    type: 'HTTP Cookie',
  },
  {
    name: '_ga_YH051CYNV3',
    provider: 'Google LLC (Google Analytics 4)',
    category: 'analytics',
    categoryLabel: 'Analytické',
    purpose: 'Udržiava stav a reláciu návštevníka pre anonymné meranie stability a rýchlosti webu.',
    duration: '2 roky',
    type: 'HTTP Cookie',
  },
  {
    name: '_gcl_au',
    provider: 'Google LLC (Google Ads)',
    category: 'marketing',
    categoryLabel: 'Marketingové',
    purpose: 'Používa sa na voliteľné vyhodnotenie efektívnosti marketingových a vzdelávacích kampaní.',
    duration: '90 dní',
    type: 'HTTP Cookie',
  },
];

const POLICY_VERSION = 'v2.0';

function generateConsentId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'marvol-' + Math.random().toString(36).substring(2, 10) + '-' + Date.now().toString(36);
}

const sendConsentAudit = async (
  consentId: string,
  action: 'accept_all' | 'reject_all' | 'custom' | 'revoke',
  prefs: { necessary: boolean; preferences: boolean; analytics: boolean; marketing: boolean }
) => {
  try {
    await fetch('/api/consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        consentId,
        action,
        version: POLICY_VERSION,
        preferences: prefs,
      }),
    });
  } catch {
    // Non-blocking for offline / network issues
  }
};

export const CookieConsent: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCookieTable, setShowCookieTable] = useState(false);

  // Preference state
  const [preferences, setPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [currentConsentId, setCurrentConsentId] = useState<string>('');
  const [currentUpdatedAt, setCurrentUpdatedAt] = useState<string>('');

  useEffect(() => {
    setMounted(true);

    const validStored = readValidCookieConsent();
    if (validStored) {
      setPreferences(validStored.preferences);
      setAnalytics(validStored.analytics);
      setMarketing(validStored.marketing);
      setCurrentConsentId(validStored.consentId);
      setCurrentUpdatedAt(validStored.updatedAt);

      updateGtagConsent({
        preferences: validStored.preferences,
        analytics: validStored.analytics,
        marketing: validStored.marketing,
      });
      setIsOpen(false);
    } else {
      // Missing or expired (>12 months) consent -> ensure analytics disabled & open banner
      setAnalyticsDisabledFlag(true);
      clearAnalyticsCookies();
      setIsOpen(true);
    }

    const handleOpen = () => {
      setIsOpen(true);
      setShowDetails(true);
    };

    window.addEventListener('openCookieSettings', handleOpen);
    return () => window.removeEventListener('openCookieSettings', handleOpen);
  }, []);

  // Broadcast banner open/close state so MobileStickyBar hides while cookie banner is visible
  useEffect(() => {
    if (!mounted || typeof document === 'undefined') return;
    document.documentElement.dataset.cookieBannerOpen = isOpen ? 'true' : 'false';
    window.dispatchEvent(
      new CustomEvent('marvolCookieBannerVisibility', { detail: { open: isOpen } })
    );
    return () => {
      delete document.documentElement.dataset.cookieBannerOpen;
    };
  }, [mounted, isOpen]);

  const savePreferences = (
    allowPreferences: boolean,
    allowAnalytics: boolean,
    allowMarketing: boolean,
    action: 'accept_all' | 'reject_all' | 'custom'
  ) => {
    const consentId = currentConsentId || generateConsentId();
    const updatedAt = new Date().toISOString();

    const newPreferences: CookiePreferences = {
      necessary: true,
      preferences: allowPreferences,
      analytics: allowAnalytics,
      marketing: allowMarketing,
      consentId,
      version: POLICY_VERSION,
      updatedAt,
    };

    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(newPreferences));
      updateGtagConsent({
        preferences: allowPreferences,
        analytics: allowAnalytics,
        marketing: allowMarketing,
      });
      window.dispatchEvent(
        new CustomEvent('marvolCookieConsentUpdated', { detail: newPreferences })
      );
    } catch (e) {
      console.warn('Nepodarilo sa uložiť nastavenia cookies do localStorage', e);
    }

    setPreferences(allowPreferences);
    setAnalytics(allowAnalytics);
    setMarketing(allowMarketing);
    setCurrentConsentId(consentId);
    setCurrentUpdatedAt(updatedAt);
    setIsOpen(false);
    setShowDetails(false);

    sendConsentAudit(consentId, action, {
      necessary: true,
      preferences: allowPreferences,
      analytics: allowAnalytics,
      marketing: allowMarketing,
    });
  };

  const handleAcceptAll = () => {
    savePreferences(true, true, true, 'accept_all');
  };

  const handleRejectAll = () => {
    savePreferences(false, false, false, 'reject_all');
  };

  const handleSaveCustom = () => {
    savePreferences(preferences, analytics, marketing, 'custom');
  };

  const handleRevokeConsent = () => {
    try {
      localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      localStorage.removeItem('marvol_calc_state');
      clearAnalyticsCookies();
      updateGtagConsent({
        preferences: false,
        analytics: false,
        marketing: false,
      });
      window.dispatchEvent(new CustomEvent('marvolCookieConsentRevoked'));
    } catch (e) {
      console.warn('Chyba pri vymazaní cookies:', e);
    }

    const revokedConsentId = currentConsentId || generateConsentId();
    sendConsentAudit(revokedConsentId, 'revoke', {
      necessary: true,
      preferences: false,
      analytics: false,
      marketing: false,
    });

    setPreferences(false);
    setAnalytics(false);
    setMarketing(false);
    setCurrentConsentId('');
    setCurrentUpdatedAt('');
    setShowDetails(false);
    setIsOpen(true);
  };

  if (!mounted || !isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      data-ui="cookie-banner"
      className="fixed bottom-[max(0.5rem,env(safe-area-inset-bottom,0px))] sm:bottom-6 left-2.5 right-2.5 sm:left-auto sm:right-6 sm:max-w-lg md:max-w-xl z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div
        data-ui="dialog"
        className="bg-slate-900/98 backdrop-blur-md border border-slate-700/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left text-slate-200 shadow-2xl max-h-[78dvh] overflow-y-auto"
      >
        {/* Compact Header */}
        <div className="flex items-start gap-2.5 sm:gap-3 mb-2.5 sm:mb-3.5">
          <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
            <CookieIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h2 id="cookie-banner-title" className="text-[13px] sm:text-base font-black text-white leading-snug">
              Nastavenia súborov cookies &amp; GDPR
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
              Používame nevyhnutné cookies na chod webu a s vaším súhlasom aj analytické a preferenčné cookies (§ 109 ods. 8 zák. č. 452/2021 Z. z.).
            </p>
          </div>
        </div>

        {/* Detailed Categories and Cookie Table (When expanded) */}
        {showDetails && (
          <div className="space-y-3 pt-3 pb-2 border-t border-slate-800 text-xs"> {/* taste-skill-ignore */}
            {/* 1. Necessary (Always on) */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <label htmlFor="cookie-necessary" className="flex items-center gap-1.5 font-bold text-white flex-wrap">
                  <ShieldIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>1. Nevyhnutné cookies (Technické)</span>
                  <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    Vždy aktívne
                  </span>
                </label>
                <p className="text-[11px] text-slate-300">
                  Potrebné pre bezpečný chod webu, ochranu pred botmi a uloženie voľby súhlasu (12 mesiacov).
                </p>
              </div>
              <input
                id="cookie-necessary"
                type="checkbox"
                checked={true}
                disabled
                className="w-5 h-5 rounded text-amber-400 bg-slate-800 border-slate-700 opacity-60 cursor-not-allowed shrink-0"
              />
            </div>

            {/* 2. Preferences */}
            <label
              htmlFor="cookie-preferences"
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="space-y-0.5">
                <span className="font-bold text-white block">2. Preferenčné cookies (Funkčné)</span>
                <p className="text-[11px] text-slate-300">
                  Umožňujú zapamätať si vaše zvolené hodnoty v solárnej kalkulačke pri prechádzaní webom.
                </p>
              </div>
              <input
                id="cookie-preferences"
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
                className="w-5 h-5 rounded text-amber-400 bg-slate-800 border-slate-700 cursor-pointer shrink-0"
              />
            </label>

            {/* 3. Analytics */}
            <label
              htmlFor="cookie-analytics"
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="space-y-0.5">
                <span className="font-bold text-white block">3. Analytické cookies (Štatistické)</span>
                <p className="text-[11px] text-slate-300">
                  Anonymné meranie návštevnosti (GA4 a Vercel Analytics) načítané výlučne po vašom súhlase.
                </p>
              </div>
              <input
                id="cookie-analytics"
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="w-5 h-5 rounded text-amber-400 bg-slate-800 border-slate-700 cursor-pointer shrink-0"
              />
            </label>

            {/* 4. Marketing */}
            <label
              htmlFor="cookie-marketing"
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="space-y-0.5">
                <span className="font-bold text-white block">4. Marketingové cookies</span>
                <p className="text-[11px] text-slate-300">
                  Umožňujú vyhodnotiť efektivitu online kampaní a zobraziť relevantné informácie o dotáciách.
                </p>
              </div>
              <input
                id="cookie-marketing"
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="w-5 h-5 rounded text-amber-400 bg-slate-800 border-slate-700 cursor-pointer shrink-0"
              />
            </label>

            {/* Expandable Scrollable Table of Specific Cookies */}
            <div className="pt-1">
              <button
                type="button"
                aria-expanded={showCookieTable}
                aria-controls="cookie-declarations-table"
                onClick={() => setShowCookieTable(!showCookieTable)}
                className="w-full min-h-[44px] text-left text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center justify-between gap-2 py-2.5 px-3 bg-slate-950/60 rounded-xl border border-slate-800 transition-colors cursor-pointer"
              >
                <span>Zoznam konkrétnych cookies ({COOKIE_DECLARATIONS.length} položiek)</span>
                <span className="text-xs shrink-0">{showCookieTable ? '▲ Skryť' : '▼ Rozbaliť'}</span>
              </button>

              {showCookieTable && (
                <div id="cookie-declarations-table" className="mt-2 space-y-1.5">
                  <p className="sm:hidden text-[11px] text-amber-400 font-medium flex items-center justify-end gap-1">
                    <span>Posuňte tabuľku vodorovne</span>
                    <span aria-hidden="true">→</span>
                  </p>
                  <div className="relative rounded-xl border border-slate-800 bg-slate-950/90 overflow-hidden">
                    <div
                      role="region"
                      aria-label="Tabuľka deklarovaných cookies"
                      tabIndex={0}
                      className="overflow-x-auto max-h-48 overflow-y-auto overscroll-contain"
                    >
                      <table className="w-full min-w-[520px] text-left text-[11px] border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-900 text-slate-200 font-bold">
                            <th className="p-2.5">Názov</th>
                            <th className="p-2.5">Kategória</th>
                            <th className="p-2.5">Poskytovateľ</th>
                            <th className="p-2.5">Expirácia</th>
                            <th className="p-2.5">Účel</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70 text-slate-300">
                          {COOKIE_DECLARATIONS.map((cookie) => (
                            <tr key={cookie.name}>
                              <td className="p-2.5 font-mono font-bold text-amber-300 whitespace-nowrap">{cookie.name}</td>
                              <td className="p-2.5 font-semibold text-emerald-400 whitespace-nowrap">{cookie.categoryLabel}</td>
                              <td className="p-2.5 whitespace-nowrap">{cookie.provider}</td>
                              <td className="p-2.5 whitespace-nowrap">{cookie.duration}</td>
                              <td className="p-2.5 min-w-[180px] leading-snug">{cookie.purpose}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none sm:hidden absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-slate-950/95 to-transparent"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Consent Audit ID Display */}
            {currentConsentId && (
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60 text-[11px] text-slate-300 space-y-0.5">
                <p className="truncate">
                  <span className="font-semibold text-white">ID vášho súhlasu:</span> {currentConsentId}
                </p>
                {currentUpdatedAt && (
                  <p>
                    <span className="font-semibold text-white">Dátum zaznamenania:</span>{' '}
                    {new Date(currentUpdatedAt).toLocaleString('sk-SK')} (platnosť 12 mesiacov, {POLICY_VERSION})
                  </p>
                )}
              </div>
            )}

            <div className="text-[11px] text-slate-300 pt-1">
              Podrobnosti nájdete v{' '}
              <Link
                href="/ochrana-osobnych-udajov"
                className="text-amber-400 hover:underline font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Zásadách ochrany osobných údajov a cookies
              </Link>
              .
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2.5 border-t border-slate-800/80"> {/* taste-skill-ignore */}
          {!showDetails ? (
            <div className="space-y-1.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="min-h-[44px] py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold border border-slate-700 transition-colors flex items-center justify-center text-center cursor-pointer active:scale-[0.98]"
                >
                  Odmietnuť všetky
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="min-h-[44px] py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black border border-amber-400 transition-colors flex items-center justify-center text-center cursor-pointer active:scale-[0.98]"
                >
                  Prijať všetky
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="min-h-[36px] sm:min-h-[40px] inline-flex items-center justify-center text-[11px] sm:text-xs text-slate-300 hover:text-amber-400 font-semibold underline underline-offset-4 py-1 px-2 cursor-pointer transition-colors"
                >
                  Prispôsobiť nastavenia a zoznam cookies →
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowDetails(false)}
                  className="min-h-[44px] text-xs text-slate-300 hover:text-white font-semibold py-2 px-3 rounded-xl border border-slate-800 bg-slate-950 cursor-pointer"
                >
                  ← Návrat
                </button>
                {currentConsentId && (
                  <button
                    type="button"
                    onClick={handleRevokeConsent}
                    className="min-h-[44px] text-xs text-rose-300 hover:text-rose-200 font-semibold py-2 px-3 rounded-xl border border-rose-800/60 bg-rose-950/30 hover:bg-rose-950/50 cursor-pointer transition-colors"
                    title="Vymaže uložený súhlas aj analytické cookies z prehliadača"
                  >
                    Odvolať súhlas
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="flex-1 sm:flex-none min-h-[44px] py-2 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
                >
                  Uložiť vybrané
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none min-h-[44px] py-2 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black border border-amber-400 transition-colors cursor-pointer"
                >
                  Prijať všetky
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
