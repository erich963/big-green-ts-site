import type { Metadata } from "next";

export const SITE_URL = "https://www.biggreents.com";
export const SITE_NAME = "Big Green T's";
const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Big Green T's - custom screen printing and embroidery" };

// Title, description, canonical URL and link-preview (Open Graph / X) tags
// for one page. `path` is the page's URL path, e.g. "/about" ("" for home).
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = path || "/";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

// Sitewide schema.org description of the business, for search engines and AI answers.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  description:
    "Family-owned custom screen printing and embroidery shop in Lebanon, NH since 1987, plus on-site event apparel and live personalization in the Upper Valley and Richmond, VA.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+1-603-448-5261",
  email: "info@biggreents.com",
  foundingDate: "1987",
  address: {
    "@type": "PostalAddress",
    streetAddress: "85 Mechanic Street",
    addressLocality: "Lebanon",
    addressRegion: "NH",
    postalCode: "03766",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "State", name: "New Hampshire" },
    { "@type": "State", name: "Vermont" },
    { "@type": "City", name: "Richmond, Virginia" },
  ],
  knowsAbout: ["Screen printing", "Embroidery", "Custom apparel", "Event merchandise", "On-site apparel personalization"],
};

// schema.org Service entry for a service page.
export function serviceJsonLd(name: string, description: string, path: string, areaServed?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    ...(areaServed ? { areaServed: { "@type": "City", name: areaServed } } : {}),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
