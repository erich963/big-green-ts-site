// Server-side Stripe helpers. Never import this from a client component.
//
// Vercel environment variables (Project → Settings → Environment Variables):
//   STRIPE_SECRET_KEY      sk_live_... (Production) / sk_test_... (Preview)
//   STRIPE_WEBHOOK_SECRET  whsec_... from the webhook endpoint in Stripe
// Without STRIPE_SECRET_KEY, product pages keep the old "Order This Item"
// request form and checkout stays off.

import { createHmac, timingSafeEqual } from "crypto";
import Stripe from "stripe";
import { orderNumber } from "./shop";

export const checkoutEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);

let client: Stripe | null = null;

export function stripe(): Stripe {
  if (!client) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
    // STRIPE_API_BASE (e.g. http://localhost:12111) points at a mock server for local testing only.
    const base = process.env.STRIPE_API_BASE ? new URL(process.env.STRIPE_API_BASE) : null;
    client = new Stripe(key, {
      ...(base && {
        host: base.hostname,
        port: base.port,
        protocol: base.protocol.replace(":", "") as "http" | "https",
      }),
      maxNetworkRetries: 2,
      appInfo: { name: "biggreents.com store" },
    });
  }
  return client;
}

/** Signature for packing slip links, so only someone with the order email can open one. */
export function slipToken(sessionId: string): string {
  return createHmac("sha256", process.env.STRIPE_SECRET_KEY || "")
    .update(`slip:${sessionId}`)
    .digest("hex")
    .slice(0, 32);
}

export function validSlipToken(sessionId: string, token: string): boolean {
  const expected = Buffer.from(slipToken(sessionId));
  const given = Buffer.from(token || "");
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export type OrderLine = { productId: string; name: string; size: string; source: string; qty: number; amount: number };

export type Order = {
  id: string;
  number: string;
  created: Date;
  paid: boolean;
  customer: { name: string; email: string; phone: string };
  shipTo: { name: string; lines: string[] } | null;
  shippingMethod: string;
  isPickup: boolean;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  discount: number;
  tax: number;
  total: number;
  paymentIntent: string | null;
  metadata: Record<string, string>;
};

/** "+16035550100" → "(603) 555-0100"; other formats are left as they are. */
function formatPhone(p: string) {
  const m = p.replace(/[^\d+]/g, "").match(/^(?:\+?1)?(\d{3})(\d{3})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : p;
}

/** Loads a Checkout Session with everything needed for emails, slips and the confirmation page. */
export async function loadOrder(sessionId: string): Promise<Order> {
  const s = await stripe().checkout.sessions.retrieve(sessionId, {
    expand: ["line_items.data.price.product", "shipping_cost.shipping_rate"],
  });

  const lines: OrderLine[] = (s.line_items?.data || []).map((li) => {
    const product = li.price?.product;
    const meta = product && typeof product === "object" && "metadata" in product ? product.metadata : {};
    return {
      productId: meta.product_id || "",
      name: meta.name || li.description || "Item",
      size: meta.size || "",
      source: meta.source || "",
      qty: li.quantity || 1,
      amount: li.amount_total,
    };
  });

  const rate = s.shipping_cost?.shipping_rate;
  const shippingMethod =
    rate && typeof rate === "object" ? rate.display_name || "Shipping" : "Shipping";
  const ship = s.collected_information?.shipping_details;
  const addr = ship?.address;
  const shipTo = addr
    ? {
        name: ship?.name || s.customer_details?.name || "",
        lines: [
          addr.line1,
          addr.line2,
          [addr.city, [addr.state, addr.postal_code].filter(Boolean).join(" ")].filter(Boolean).join(", "),
        ].filter((l): l is string => Boolean(l)),
      }
    : null;

  return {
    id: s.id,
    number: orderNumber(s.id),
    created: new Date(s.created * 1000),
    paid: s.payment_status === "paid" || s.payment_status === "no_payment_required",
    customer: {
      name: s.customer_details?.name || ship?.name || "",
      email: s.customer_details?.email || "",
      phone: formatPhone(s.customer_details?.phone || ""),
    },
    shipTo,
    shippingMethod,
    isPickup: /pickup/i.test(shippingMethod),
    lines,
    subtotal: s.amount_subtotal || 0,
    shipping: s.shipping_cost?.amount_total || 0,
    discount: s.total_details?.amount_discount || 0,
    tax: s.total_details?.amount_tax || 0,
    total: s.amount_total || 0,
    paymentIntent: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id || null,
    metadata: (s.metadata || {}) as Record<string, string>,
  };
}
