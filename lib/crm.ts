// Sends each successful lead form submission to the SmrtStack CRM, alongside
// the Formspree email. Also keeps the visitor's ad attribution (UTM tags and
// click IDs) for 90 days so a lead is credited even if they convert on a
// later visit.
//
// The browser posts to this site's own /api/lead route, which forwards to the
// CRM from the server (app/api/lead/route.ts). Same-site requests aren't
// blocked by ad blockers, tracking protection or private browsing.

import {
  CONSENT_STORAGE_KEY,
  CONSENT_WINDOW_KEY,
  NO_BANNER_REGIONS,
  REGION_COOKIE,
} from "./analytics";

/** Same-site route that relays leads to the CRM. */
const LEAD_ROUTE = "/api/lead";

const ATTRIBUTION_KEY = "bgt-attribution";
const ATTRIBUTION_DAYS = 90;

const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
] as const;

type Attribution = Partial<Record<(typeof ATTRIBUTION_PARAMS)[number], string>>;

/**
 * Saves any UTM tags and click IDs in the current URL. A visit with new tags
 * replaces the saved set (the latest ad click is the one to credit); a visit
 * without tags keeps it until it expires.
 */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of ATTRIBUTION_PARAMS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 500);
    }
    if (Object.keys(found).length === 0) return;
    const expires = Date.now() + ATTRIBUTION_DAYS * 24 * 60 * 60 * 1000;
    localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({ values: found, expires }));
  } catch {
    // Storage blocked (private mode, etc.): skip attribution.
  }
}

function storedAttribution(): Attribution {
  try {
    const saved = JSON.parse(localStorage.getItem(ATTRIBUTION_KEY) || "null");
    if (!saved || typeof saved.expires !== "number") return {};
    if (saved.expires < Date.now()) {
      localStorage.removeItem(ATTRIBUTION_KEY);
      return {};
    }
    return saved.values || {};
  } catch {
    return {};
  }
}

/** Version label for consent recorded through the cookie banner. */
const BANNER_SOURCE = "cookie-banner-v1";

/**
 * The visitor's cookie consent at submit time, as CRM fields. Empty when they
 * never made a choice (and aren't covered by a no-banner region default).
 * The banner has no separate marketing bucket, so marketing mirrors ads.
 */
function savedConsent() {
  // A choice made on this page wins; otherwise the stored one.
  const live = (window as unknown as Record<string, unknown>)[CONSENT_WINDOW_KEY];
  if (live) return live as { analytics?: unknown; ads?: unknown; source?: unknown };
  try {
    return JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function consentFields(): Record<string, string | boolean> {
  try {
    const saved = savedConsent();
    if (saved && typeof saved.analytics === "boolean" && typeof saved.ads === "boolean") {
      return {
        consent_analytics: saved.analytics,
        consent_ads: saved.ads,
        consent_marketing: saved.ads,
        // "gpc": opted out automatically by the browser's Global Privacy Control.
        consent_source: saved.source === "gpc" ? "gpc" : BANNER_SOURCE,
      };
    }
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
    const m = document.cookie.match(new RegExp(`(?:^|; )${REGION_COOKIE}=([^;]*)`));
    if (!gpc && m && NO_BANNER_REGIONS.includes(m[1])) {
      return {
        consent_analytics: true,
        consent_ads: true,
        consent_marketing: true,
        consent_source: "nh-default",
      };
    }
  } catch {
    // Unreadable state: send no consent fields.
  }
  return {};
}

/** CRM "form" label for each site form. */
const FORM_LABELS: Record<string, string> = {
  quote: "quote-request",
  event: "event-booking",
  contact: "contact",
  order: "store-order",
};

// Form field names (as they appear in the Formspree email) for each CRM field.
const COMPANY_FIELDS = ["Organization", "Event / Organization"];
const MESSAGE_FIELDS = ["Message", "Project Details", "Event Details", "Notes"];
// Extra details folded into the CRM message so nothing is lost.
const DETAIL_FIELDS = [
  "Service",
  "Quantity",
  "Needed By",
  "Event Date",
  "Event Location",
  "Expected Attendance",
  "Item",
  "Size",
  "Price",
  "Source",
];

/** Posts the submitted form to the CRM. Never throws and never delays the visitor. */
export function sendLeadToCrm(form: HTMLFormElement, formType: string) {
  try {
    const data = new FormData(form);
    const get = (name: string) => {
      const v = data.get(name);
      return typeof v === "string" ? v.trim() : "";
    };
    const first = (names: string[]) => names.map(get).find(Boolean) || "";

    const firstName = get("First Name");
    const lastName = get("Last Name");
    const details = DETAIL_FIELDS.filter((f) => get(f)).map((f) => `${f}: ${get(f)}`);
    const body = first(MESSAGE_FIELDS);
    const message = [details.join("\n"), body].filter(Boolean).join("\n\n");

    const payload: Record<string, string> = {
      name: [firstName, lastName].filter(Boolean).join(" "),
      firstName,
      lastName,
      email: get("email"),
      phone: get("Phone"),
      company: first(COMPANY_FIELDS),
      message,
      form: FORM_LABELS[formType] || formType,
      page: window.location.pathname,
      referrer: document.referrer,
      honeypot: get("_gotcha"),
      ...storedAttribution(),
    };
    for (const key of Object.keys(payload)) if (!payload[key]) delete payload[key];
    const lead = { ...payload, ...consentFields() };

    fetch(LEAD_ROUTE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // A CRM problem must never affect the visitor.
  }
}

/**
 * Attribution and consent for a store checkout, carried through Stripe so the
 * paid order reaches the CRM with the same fields as a lead.
 */
export function checkoutTracking(): Record<string, string | boolean> {
  try {
    return {
      ...storedAttribution(),
      ...consentFields(),
      referrer: document.referrer.slice(0, 450),
    };
  } catch {
    return {};
  }
}
