import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/consent/CookieBanner";
import AttributionCapture from "@/components/AttributionCapture";
import { GTM_ID, consentDefaultScript } from "@/lib/analytics";
import { JsonLd, SITE_URL, businessJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Big Green T's | Custom Screen Printing & Embroidery Since 1987",
  description:
    "Family-owned screen printing and embroidery in Lebanon, NH since 1987, serving the Upper Valley of NH and VT, plus event apparel in Richmond, VA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={businessJsonLd} />
        <AttributionCapture />
        {GTM_ID && (
          <>
            {/* Consent defaults must be set before GTM loads. */}
            <Script id="consent-default" strategy="afterInteractive">
              {`${consentDefaultScript}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        )}
        <Header />
        <main>{children}</main>
        <Footer />
        {GTM_ID && <CookieBanner />}
      </body>
    </html>
  );
}
