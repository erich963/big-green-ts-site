// Google Tag Manager container for biggreents.com.
// Big Green T's container (owned by info@biggreents.com). Set to "" to turn off
// tracking, the cookie banner and the footer Cookie Settings link.
export const GTM_ID = "GTM-TVZ3P5C3";

export const CONSENT_STORAGE_KEY = "bgt-consent";
export const CONSENT_OPEN_EVENT = "bgt:open-cookie-settings";

/** Cookie set by middleware.ts with the visitor's "COUNTRY-STATE", e.g. "US-NH". */
export const REGION_COOKIE = "bgt-region";

/**
 * Regions where no banner is shown: analytics and ads are on by default, and
 * visitors can still opt out with Cookie Settings or Global Privacy Control.
 */
export const NO_BANNER_REGIONS = ["US-NH"];

/** A visitor's saved cookie preferences. */
export type ConsentPrefs = { analytics: boolean; ads: boolean };

/**
 * Window property holding the choice made on this page, so it's still known
 * at form submit when the browser blocks localStorage.
 */
export const CONSENT_WINDOW_KEY = "__bgtConsent";

const state = (on: boolean) => (on ? "granted" : "denied");

/** Google Consent Mode v2 signals for a set of preferences. */
export const consentSignals = (prefs: ConsentPrefs) => ({
  analytics_storage: state(prefs.analytics),
  ad_storage: state(prefs.ads),
  ad_user_data: state(prefs.ads),
  ad_personalization: state(prefs.ads),
});

/**
 * Runs before GTM loads. Every signal defaults to "denied", so nothing is
 * tracked until the visitor accepts; a saved choice is restored on later visits.
 * In NO_BANNER_REGIONS, visitors with no saved choice and no GPC signal are
 * treated as accepted.
 */
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', ${JSON.stringify({
  ...consentSignals({ analytics: false, ads: false }),
  wait_for_update: 500,
})});
gtag('set', 'ads_data_redaction', true);
try {
  var p = JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}') || 'null');
  if (!p && !navigator.globalPrivacyControl) {
    var m = document.cookie.match(/(?:^|; )${REGION_COOKIE}=([^;]*)/);
    if (m && ${JSON.stringify(NO_BANNER_REGIONS)}.indexOf(m[1]) > -1) p = { analytics: true, ads: true };
  }
  if (p) {
    var a = p.ads ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: p.analytics ? 'granted' : 'denied',
      ad_storage: a, ad_user_data: a, ad_personalization: a
    });
  }
} catch (e) {}
`;
