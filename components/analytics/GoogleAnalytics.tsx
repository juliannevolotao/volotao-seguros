import Script from "next/script";

/**
 * Renders the GA4 gtag.js snippet only when NEXT_PUBLIC_GA_MEASUREMENT_ID is
 * set (see .env.example) — absent that, this renders nothing, so there's no
 * broken/placeholder analytics tag shipped before the real ID exists.
 */
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </Script>
    </>
  );
}
