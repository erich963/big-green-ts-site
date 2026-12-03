// Google Tag Manager container for biggreents.com.
// Leave empty until the Big Green T's GTM container exists. While empty,
// no tracking loads and the cookie banner stays hidden.
export const GTM_ID = "";

export const CONSENT_STORAGE_KEY = "bgt-consent";
export const CONSENT_OPEN_EVENT = "bgt:open-cookie-settings";

/** A visitor's saved cookie preferences. */
export type ConsentPrefs = { analytics: boolean; ads: boolean };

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
  if (p) {
    var a = p.ads ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: p.analytics ? 'granted' : 'denied',
      ad_storage: a, ad_user_data: a, ad_personalization: a
    });
  }
} catch (e) {}
`;
