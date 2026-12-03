"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  consentSignals,
  type ConsentChoice,
} from "@/lib/analytics";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readChoice(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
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
  gtag("consent", "update", consentSignals(choice));
  w.dataLayer.push({ event: "consent_update", consent_choice: choice });
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (readChoice() === null) {
      // Honor the browser's Global Privacy Control signal as a decline.
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl;
      if (gpc) saveChoice("denied");
      else setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    saveChoice(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <div className="container-content py-4 flex flex-col md:flex-row md:items-center gap-4">
        <p className="text-sm text-gray-700 leading-relaxed flex-1">
          We use cookies to understand how our site is used and to measure our
          ads. You can accept or decline, and change your mind anytime from
          &ldquo;Cookie Settings&rdquo; in the footer.{" "}
          <Link href="/privacy" className="text-[#00693e] font-medium underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="flex-1 md:flex-none border-2 border-[#00693e] text-[#00693e] font-semibold text-sm px-5 py-2 rounded hover:bg-[#e8f5ee] transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="flex-1 md:flex-none border-2 border-[#00693e] bg-[#00693e] text-white font-semibold text-sm px-5 py-2 rounded hover:bg-[#004d2d] transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
