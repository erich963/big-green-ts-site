# Reminders

Open items to revisit. Mark an item done by moving it to "Resolved" with the date.

## Open

### Online store go-live (Stripe checkout)
- Added: 2026-12-11 · Revisit: when Brian's Stripe account is ready
- Built and on the branch; stays off (old "Order This Item" form) until `STRIPE_SECRET_KEY` is set in Vercel.
- Brian: Stripe account in the business's name (bank, EIN, statement descriptor "BIG GREEN TS", customer receipt emails on).
- Vercel env vars: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. Stripe webhook: `https://www.biggreents.com/api/stripe/webhook`, events `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
- Test with test keys and card 4242 4242 4242 4242, then switch to live keys.
- GTM: GA4 event tags for `add_to_cart`, `begin_checkout`, `purchase`.
- Ask his accountant about Virginia sales tax.
- Supplies: shipping scale (~$25), poly mailers, free Pirate Ship account.
- After ~50 orders: check shipping collected vs postage paid ($9.95 / $15.95 flat); raise $1 if under 97%.

### Privacy wording follow-ups
- Added: 2026-12-03 · Revisit: 2026-12-17
- **Form privacy note** (`components/forms/fields.tsx`, `PrivacyNote`): says "We only use your information to respond to your request." The privacy policy also lists improving services and measuring ads. Option: "We use your information to respond to your request. See our Privacy Policy."
- **Global Privacy Control**: the site honors GPC as an opt-out (`components/consent/CookieBanner.tsx`), but the privacy policy no longer mentions it. Option: add one line to "Cookies and Advertising".
- Decision on 2026-12-03: keep both as is for now.

### Page styling: hero backgrounds and section separation
- Added: 2026-12-03 · Revisit: when ready
- Inner-page heroes (Services, Screen Printing, Embroidery, Events, Richmond, About, Store, forms) are white and sit on white sections below, so the break between sections is soft.
- Tried on Services: light green hero, then light gray (`bg-gray-50`, like other gray sections). Reverted to white on 2026-12-03 to revisit later.
- Options: light gray hero on every inner page, light gray on Services only, or keep white.

### Richmond reviews section (hidden)
- Added: 2026-12-04 · Revisit: once real reviews are collected
- The "What Event Organizers Say" section on the Richmond page had placeholder text ("Your review will appear here."), so it's hidden for now.
- To turn it back on: add 2–3 real organizer quotes (name, event) to `app/richmond-va/page.tsx` and set `SHOW_REVIEWS = true`.

## Resolved

### Mark generate_lead as a GA4 key event
- Added: 2026-12-08 · Revisit: 2026-12-10 (bundled into the 1:00 PM ET indexing reminder); rolls to 2026-12-11 if not confirmed
- GA4 had no events yet on 2026-12-08 (new property). Once `generate_lead` appears: Admin > Data display > Events > Recent events, then click the star (no default value, once per event).
- If it never appears: confirm the GTM container is published, then submit a test quote with cookies accepted.
- Resolved 2026-12-10: generate_lead starred as a key event in GA4.

### Request indexing for remaining pages (Search Console)
- Added: 2026-12-08 · Revisit: 2026-12-10 (1:00 PM ET); rollover reminder set for 2026-12-11 1:00 PM ET if not confirmed done
- Homepage done 2026-12-08 (daily quota hit). In Search Console (SmrtStack login), inspect each URL and click Request indexing / Request again:
  - https://www.biggreents.com/services
  - https://www.biggreents.com/screen-printing
  - https://www.biggreents.com/embroidery
  - https://www.biggreents.com/event-merch
  - https://www.biggreents.com/richmond-va
  - optional: /about, /store
- Resolved 2026-12-10: indexing requested for all remaining pages.

### Favicon check (Safari "B" placeholder)
- Added: 2026-12-08 · Revisit: 2026-12-10 (bundled into the 1:00 PM ET reminder)
- Safari (desktop Private window and phone) showed a grey "B" instead of the logo. A white-square version (commit 0eb0d9c) was tried, then the transparent full logo was restored (commit bf44a62) on request.
- Check: new Safari Private window (open a second tab so the tab bar shows) and phone.
- If still "B": green square with the white logo/text, a tighter crop, or restore the white-square version.
- Google search results update the icon separately (days to weeks).
- Resolved 2026-12-08: icon showing in Safari; white-square version restored and live (commit c7c21df).

### Test live form submission
- Revisit: 2026-12-07 (1:00 PM ET reminder scheduled)
- Submit one real test at https://www.biggreents.com/quote-request.
- Confirm it lands on biggreents.com/thank-you (not Formspree's page) and the email reaches info@biggreents.com.
- If it lands on Formspree's page, reCAPTCHA is probably on in Formspree; turn it off so background submits (and lead tracking) work.
- Resolved 2026-12-08: test quote landed on /thank-you, generate_lead reached GA4 (DebugView), email arrived at info@biggreents.com.

