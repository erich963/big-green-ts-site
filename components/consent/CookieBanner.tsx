"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  CONSENT_WINDOW_KEY,
  NO_BANNER_REGIONS,
  REGION_COOKIE,
  consentSignals,
  type ConsentPrefs,
} from "@/lib/analytics";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const ALL_ON: ConsentPrefs = { analytics: true, ads: true };
const ALL_OFF: ConsentPrefs = { analytics: false, ads: false };

function readPrefs(): ConsentPrefs | null {
  try {
    const p = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || "null");
    return p && typeof p.analytics === "boolean" && typeof p.ads === "boolean"
      ? p
      : null;
  } catch {
    return null;
  }
}

function inNoBannerRegion(): boolean {
  const m = document.cookie.match(new RegExp(`(?:^|; )${REGION_COOKIE}=([^;]*)`));
  return !!m && NO_BANNER_REGIONS.includes(m[1]);
}

function savePrefs(prefs: ConsentPrefs, source?: "gpc") {
  // "source" marks a choice the browser made (GPC) rather than the visitor.
  const record = source ? { ...prefs, source } : prefs;
  (window as unknown as Record<string, unknown>)[CONSENT_WINDOW_KEY] = record;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  const w = window as GtagWindow;
  w.dataLayer = w.dataLayer || [];
  const gtag =
    w.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  gtag("consent", "update", consentSignals(prefs));
  w.dataLayer.push({ event: "consent_update", ...prefs });
}

function Toggle({
  id,
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-t border-gray-100 first:border-t-0">
      <div>
        <label htmlFor={id} className="font-semibold text-gray-900 text-sm">
          {label}
        </label>
        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative shrink-0 mt-0.5 h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-[#00693e]" : "bg-gray-300"
        } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
        <span className="sr-only">{checked ? "On" : "Off"}</span>
      </button>
    </div>
  );
}

export default function CookieBanner() {
  const [view, setView] = useState<"hidden" | "banner" | "preferences">("hidden");
  const [draft, setDraft] = useState<ConsentPrefs>(ALL_ON);

  useEffect(() => {
    if (readPrefs() === null) {
      // Honor the browser's Global Privacy Control signal as an opt-out.
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl;
      if (gpc) savePrefs(ALL_OFF, "gpc");
      else if (!inNoBannerRegion()) setView("banner");
    }
    const openPrefs = () => {
      setDraft(readPrefs() ?? ALL_ON);
      setView("preferences");
    };
    window.addEventListener(CONSENT_OPEN_EVENT, openPrefs);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openPrefs);
  }, []);

  if (view === "hidden") return null;

  const finish = (prefs: ConsentPrefs) => {
    savePrefs(prefs);
    setView("hidden");
  };

  if (view === "banner") {
    return (
      <div
        role="region"
        aria-label="Cookie notice"
        className="print:hidden fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      >
        <div className="container-content py-4 flex flex-col md:flex-row md:items-center gap-4">
          <p className="text-sm text-gray-700 leading-relaxed flex-1">
            We use cookies to understand how visitors use our website and
            improve it.{" "}
            <Link href="/privacy" className="text-[#00693e] font-medium underline">
              Privacy Policy
            </Link>
          </p>
          <div className="grid grid-cols-2 gap-3 shrink-0 md:flex md:items-center md:gap-4">
            <button
              type="button"
              onClick={() => {
                setDraft(ALL_ON);
                setView("preferences");
              }}
              className="col-span-2 text-left text-sm font-medium text-gray-600 underline hover:text-[#00693e]"
            >
              Manage preferences
            </button>
            <button
              type="button"
              onClick={() => finish(ALL_ON)}
              className="border border-[#00693e] bg-[#00693e] text-white font-semibold text-sm px-5 py-2 rounded hover:bg-[#004d2d] transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => finish(ALL_OFF)}
              className="border border-[#00693e] text-[#00693e] font-semibold text-sm px-5 py-2 rounded hover:bg-[#e8f5ee] transition-colors"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="print:hidden fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
        className="w-full max-w-md rounded-lg bg-white shadow-xl"
      >
        <div className="p-6">
          <h2 id="cookie-prefs-title" className="text-lg font-bold text-gray-900">
            Cookie preferences
          </h2>
          <p className="text-sm text-gray-600 mt-1 mb-4">
            Choose which cookies we can use. You can change this anytime from
            &ldquo;Cookie Settings&rdquo; at the bottom of the page.
          </p>
          <Toggle
            id="cookie-essential"
            label="Essential"
            description="Needed for the site to work, including remembering these choices. Always on."
            checked
            disabled
          />
          <Toggle
            id="cookie-analytics"
            label="Analytics"
            description="Helps us understand how visitors use the site (Google Analytics)."
            checked={draft.analytics}
            onChange={(v) => setDraft((d) => ({ ...d, analytics: v }))}
          />
          <Toggle
            id="cookie-ads"
            label="Advertising"
            description="Measures our ads and may show our ads to past visitors (Google Ads)."
            checked={draft.ads}
            onChange={(v) => setDraft((d) => ({ ...d, ads: v }))}
          />
        </div>
        <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
          <button
            type="button"
            onClick={() => setView(readPrefs() ? "hidden" : "banner")}
            className="text-sm font-medium text-gray-600 px-3 py-2 hover:text-gray-900"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => finish(draft)}
            className="bg-[#00693e] text-white font-semibold text-sm px-5 py-2 rounded hover:bg-[#004d2d] transition-colors"
          >
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
}
