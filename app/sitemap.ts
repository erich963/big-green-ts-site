import type { MetadataRoute } from "next";
import { events, sports } from "@/data/store";

const SITE = "https://www.biggreents.com";

const PAGES = [
  "",
  "/services",
  "/screen-printing",
  "/embroidery",
  "/event-merch",
  "/richmond-va",
  "/about",
  "/store",
  "/quote-request",
  "/events/contact",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE}${path}` })),
    ...sports.map((s) => ({ url: `${SITE}/store/sports/${s.id}` })),
    ...events.map((e) => ({ url: `${SITE}/store/events/${e.id}` })),
  ];
}
