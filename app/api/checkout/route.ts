import { NextResponse } from "next/server";
import { checkoutEnabled, stripe } from "@/lib/stripe";
import { cleanCart, findProduct, SHIPPING_OPTIONS } from "@/lib/shop";

const MAX_BODY_BYTES = 20_000;

// Tracking fields the browser may send along (lib/crm.ts checkoutTracking).
const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "referrer",
  "consent_analytics",
  "consent_ads",
  "consent_marketing",
  "consent_source",
];

// Creates a Stripe Checkout page for the visitor's cart and returns its URL.
// Prices always come from data/store.ts, never from the browser.
export async function POST(request: Request) {
  if (!checkoutEnabled()) {
    return NextResponse.json({ error: "Online checkout isn't available yet." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) throw new Error("too large");
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const lines = cleanCart(body.lines);
  if (lines.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // Stripe metadata: string values up to 500 characters.
  const metadata: Record<string, string> = {};
  const tracking = (body.tracking && typeof body.tracking === "object" ? body.tracking : {}) as Record<
    string,
    unknown
  >;
  for (const key of TRACKING_KEYS) {
    const v = tracking[key];
    if (typeof v === "string" && v) metadata[key] = v.slice(0, 450);
    if (typeof v === "boolean") metadata[key] = String(v);
  }

  const origin = new URL(request.url).origin;

  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: lines.map(({ id, size, qty }) => {
        const { product, source } = findProduct(id)!;
        return {
          quantity: qty,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(product.price * 100),
            product_data: {
              name: `${product.name} - Size ${size}`,
              description: source,
              metadata: { product_id: id, name: product.name, size, source },
            },
          },
        };
      }),
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: SHIPPING_OPTIONS.map((o) => ({
        shipping_rate_data: {
          type: "fixed_amount" as const,
          display_name: o.label,
          fixed_amount: { amount: o.amount, currency: "usd" },
          ...(o.days && {
            delivery_estimate: {
              minimum: { unit: "business_day" as const, value: o.days[0] },
              maximum: { unit: "business_day" as const, value: o.days[1] },
            },
          }),
          metadata: { option: o.id },
        },
      })),
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
      payment_intent_data: { description: "Big Green T's online store order" },
      metadata,
      success_url: `${origin}/store/order-confirmed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("checkout: Stripe session failed", err);
    return NextResponse.json(
      { error: "We couldn't start checkout. Please try again, or call us at (603) 448-5261." },
      { status: 502 },
    );
  }
}
