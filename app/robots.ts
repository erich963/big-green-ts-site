import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Order, cart and packing slip pages are not landing pages.
    rules: { userAgent: "*", allow: "/", disallow: ["/store/order", "/store/orders/", "/cart", "/thank-you"] },
    sitemap: "https://www.biggreents.com/sitemap.xml",
  };
}
