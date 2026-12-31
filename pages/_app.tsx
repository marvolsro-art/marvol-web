import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { CookieConsent } from "@/components/CookieConsent";
import {
  GA_TRACKING_ID,
  clearAnalyticsCookies,
  pageview,
  readValidCookieConsent,
  setAnalyticsDisabledFlag,
} from "@/lib/gtag";
import { scrollToHashElement } from "@/lib/scroll";
import { Analytics } from "@vercel/analytics/next";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [consentFlags, setConsentFlags] = useState<{
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
  } | null>(null);

  // Sync analytics loading strictly with valid (<= 12 months) user consent
  useEffect(() => {
    const syncConsent = () => {
      const stored = readValidCookieConsent();
      if (stored && stored.analytics) {
        setAnalyticsDisabledFlag(false);
        setConsentFlags({
          analytics: true,
          marketing: Boolean(stored.marketing),
          preferences: Boolean(stored.preferences),
        });
      } else {
        setAnalyticsDisabledFlag(true);
        clearAnalyticsCookies({ keepMarketing: Boolean(stored?.marketing) });
        setConsentFlags(null);
      }
    };

    syncConsent();

    window.addEventListener("marvolCookieConsentUpdated", syncConsent);
    window.addEventListener("marvolCookieConsentRevoked", syncConsent);
    window.addEventListener("storage", syncConsent);
    return () => {
      window.removeEventListener("marvolCookieConsentUpdated", syncConsent);
      window.removeEventListener("marvolCookieConsentRevoked", syncConsent);
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  const allowAnalytics = Boolean(consentFlags?.analytics);
  const adConsentValue = consentFlags?.marketing ? "granted" : "denied";
  const prefConsentValue = consentFlags?.preferences ? "granted" : "denied";

  // Mount single GA4 gtag.js + init ONLY while analytics consent is granted; tear down cleanly on revocation
  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const removeGaScripts = () => {
      document.getElementById("google-analytics-src")?.remove();
      document.getElementById("google-analytics-init")?.remove();
    };

    if (!allowAnalytics) {
      setAnalyticsDisabledFlag(true);
      removeGaScripts();
      return;
    }

    setAnalyticsDisabledFlag(false);

    if (!document.getElementById("google-analytics-src")) {
      const srcScript = document.createElement("script");
      srcScript.id = "google-analytics-src";
      srcScript.async = true;
      srcScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
      document.head.appendChild(srcScript);
    }

    if (!document.getElementById("google-analytics-init")) {
      const initScript = document.createElement("script");
      initScript.id = "google-analytics-init";
      initScript.text = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('consent', 'default', {
          'analytics_storage': 'granted',
          'ad_storage': '${adConsentValue}',
          'ad_user_data': '${adConsentValue}',
          'ad_personalization': '${adConsentValue}',
          'functionality_storage': '${prefConsentValue}',
          'personalization_storage': '${prefConsentValue}'
        });
        gtag('js', new Date());
        gtag('config', '${GA_TRACKING_ID}', {
          anonymize_ip: true,
          page_path: window.location.pathname
        });
      `;
      document.head.appendChild(initScript);
    } else if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: adConsentValue,
        ad_user_data: adConsentValue,
        ad_personalization: adConsentValue,
        functionality_storage: prefConsentValue,
        personalization_storage: prefConsentValue,
      });
    }

    return () => {
      if (!readValidCookieConsent()?.analytics) {
        removeGaScripts();
      }
    };
  }, [allowAnalytics, adConsentValue, prefConsentValue]);

  useEffect(() => {
    const scrollIfHashPresent = (url: string) => {
      const hashIndex = url.indexOf("#");
      if (hashIndex === -1) return;
      const hash = url.slice(hashIndex + 1);
      if (!hash) return;
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollToHashElement(hash, "smooth");
        }, 120);
      });
    };

    const handleRouteChange = (url: string) => {
      pageview(url);
      scrollIfHashPresent(url);
    };

    if (typeof window !== "undefined" && window.location.hash) {
      scrollIfHashPresent(window.location.href);
    }

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Component {...pageProps} />
      {allowAnalytics && <Analytics />}
      <CookieConsent />
    </>
  );
}
