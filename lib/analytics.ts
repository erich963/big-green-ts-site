// Google Tag Manager container for biggreents.com.
// Leave empty until the Big Green T's GTM container exists. While empty,
// no tracking loads and the cookie banner stays hidden.
export const GTM_ID = "";

export const CONSENT_STORAGE_KEY = "bgt-consent";
export const CONSENT_OPEN_EVENT = "bgt:open-cookie-settings";

export type ConsentChoice = "granted" | "denied";

/** Google Consent Mode v2 signals covered by the banner. */
export const consentSignals = (choice: ConsentChoice) => ({
  ad_storage: choice,
  ad_user_data: choice,
  ad_personalization: choice,
  analytics_storage: choice,
});

/**
 * Runs before GTM loads. Defaults every signal to "denied" (opt-in) and
 * restores a saved choice, so tags never fire before the visitor decides.
 */
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', ${JSON.stringify({ ...consentSignals("denied"), wait_for_update: 500 })});
gtag('set', 'ads_data_redaction', true);
try {
  if (localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'granted') {
    gtag('consent', 'update', ${JSON.stringify(consentSignals("granted"))});
  }
} catch (e) {}
`;
