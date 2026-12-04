import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // The order page is a form filled from product links, not a landing page.
    rules: { userAgent: "*", allow: "/", disallow: ["/store/order", "/thank-you"] },
    sitemap: "https://www.biggreents.com/sitemap.xml",
  };
}
