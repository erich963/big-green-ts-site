// GA4 ecommerce events pushed to the GTM dataLayer (add_to_cart,
// begin_checkout, purchase). GTM needs a GA4 Event tag for each to send them;
// consent mode still applies.

export type GaItem = {
  item_id: string;
  item_name: string;
  item_variant?: string;
  item_category?: string;
  price: number;
  quantity: number;
};

export function pushEcommerce(event: string, ecommerce: Record<string, unknown>) {
  try {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ ecommerce: null }); // clear the previous ecommerce object
    w.dataLayer.push({ event, ecommerce: { currency: "USD", ...ecommerce } });
  } catch {
    // Tracking must never break the store.
  }
}
