import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { CookieConsent } from "@/components/CookieConsent";
import { GA_TRACKING_ID, pageview } from "@/lib/gtag";
import { scrollToHashElement } from "@/lib/scroll";
import { Analytics } from "@vercel/analytics/next";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    const scrollIfHashPresent = (url: string) => {
      const hashIndex = url.indexOf("#");
      if (hashIndex === -1) return;
      const hash = url.slice(hashIndex + 1);
      if (!hash) return;
      // Wait for new page DOM to mount and layout before calculating offset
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

    // Handle direct initial load with a hash (e.g., /#kalkulacka)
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

      {/* Google Analytics 4 (gtag.js) */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}

          // Google Consent Mode v2 Default Settings (strict privacy opt-in)
          gtag('consent', 'default', {
            'analytics_storage': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'wait_for_update': 500
          });

          gtag('js', new Date());
          gtag('config', '${GA_TRACKING_ID}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>

      <Component {...pageProps} />
      <Analytics />
      <CookieConsent />
    </>
  );
}
