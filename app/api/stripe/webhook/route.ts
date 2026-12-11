import { NextResponse } from "next/server";
import { stripe, loadOrder, slipToken, type Order } from "@/lib/stripe";
import { dollars } from "@/lib/shop";
import { FORM_ENDPOINTS } from "@/lib/forms";
import { CRM_ENDPOINT } from "@/lib/crmEndpoint";

// Stripe calls this when a checkout is paid. It emails Brian the order (through
// the site's Formspree form, with a packing slip link) and sends the order to
// the SmrtStack CRM.
//
// Stripe setup: Developers → Webhooks → Add endpoint
//   URL:    https://www.biggreents.com/api/stripe/webhook
//   Events: checkout.session.completed, checkout.session.async_payment_succeeded
// then put its signing secret in STRIPE_WEBHOOK_SECRET.

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new NextResponse("Webhook secret not set", { status: 500 });

  const body = await request.text();
  let event;
  try {
    event = stripe().webhooks.constructEvent(body, request.headers.get("stripe-signature") || "", secret);
  } catch {
    return new NextResponse("Bad signature", { status: 400 });
  }

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return NextResponse.json({ received: true });
  }

  const order = await loadOrder(event.data.object.id);
  // Delayed payment methods finish later with async_payment_succeeded.
  if (!order.paid) return NextResponse.json({ received: true, pending: true });

  const origin = new URL(request.url).origin;
  const slipUrl = `${origin}/store/orders/${order.id}/slip?t=${slipToken(order.id)}`;
  const stripeUrl = order.paymentIntent
    ? `https://dashboard.stripe.com/${event.livemode ? "" : "test/"}payments/${order.paymentIntent}`
    : "";

  console.log("order paid", JSON.stringify({ order: order.number, total: order.total, items: order.lines.length }));

  // Brian's email. If it fails, answer 500 so Stripe retries the webhook.
  const emailed = await emailOrder(order, slipUrl, stripeUrl);
  if (!emailed) return new NextResponse("Order email failed", { status: 500 });

  await sendOrderToCrm(order);
  return NextResponse.json({ received: true });
}

const itemLine = (l: Order["lines"][number]) =>
  `${l.qty} × ${l.name}${l.size ? ` - Size ${l.size}` : ""}${l.source ? ` (${l.source})` : ""} - ${dollars(l.amount)}`;

function totalsLine(o: Order) {
  return [
    `Items ${dollars(o.subtotal)}`,
    `Shipping ${dollars(o.shipping)}`,
    o.discount ? `Discount -${dollars(o.discount)}` : "",
    o.tax ? `Tax ${dollars(o.tax)}` : "",
    `Total ${dollars(o.total)}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

async function emailOrder(o: Order, slipUrl: string, stripeUrl: string): Promise<boolean> {
  const name = o.customer.name || o.shipTo?.name || "Customer";
  const fields: Record<string, string> = {
    _subject: `${name} - New Online Order ${o.number} (${dollars(o.total)}) - Big Green T's`,
    Form: "Online Order (paid)",
    Order: o.number,
    Items: o.lines.map(itemLine).join("\n"),
    Shipping: o.shippingMethod,
    "Ship To": o.isPickup
      ? "Customer will pick up at the shop"
      : o.shipTo
        ? [o.shipTo.name, ...o.shipTo.lines].join("\n")
        : "No address given",
    Paid: totalsLine(o),
    Customer: name,
    email: o.customer.email,
    Phone: o.customer.phone,
    "Packing Slip": slipUrl,
    ...(stripeUrl && { "Payment in Stripe": stripeUrl }),
  };
  try {
    const res = await fetch(FORM_ENDPOINTS.order, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) console.error("order email failed", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (err) {
    console.error("order email error", err);
    return false;
  }
}

async function sendOrderToCrm(o: Order) {
  if (!CRM_ENDPOINT) return;
  const name = o.customer.name || o.shipTo?.name || "";
  const [firstName, ...rest] = name.split(" ");
  const m = o.metadata;
  const bool = (v?: string) => (v === "true" ? true : v === "false" ? false : undefined);

  const message = [
    `Online order ${o.number} - PAID ${dollars(o.total)}`,
    "",
    ...o.lines.map(itemLine),
    "",
    totalsLine(o),
    `Shipping: ${o.shippingMethod}`,
    o.isPickup ? "Pickup at the shop" : o.shipTo ? `Ship to: ${[o.shipTo.name, ...o.shipTo.lines].join(", ")}` : "",
  ]
    .join("\n")
    .trim();

  const payload: Record<string, unknown> = {
    name,
    firstName,
    lastName: rest.join(" "),
    email: o.customer.email,
    phone: o.customer.phone,
    message,
    form: "store-purchase",
    page: "/cart",
    referrer: m.referrer,
    order_number: o.number,
    order_total: o.total / 100,
    order_status: "new",
    shipping_method: o.shippingMethod,
    utm_source: m.utm_source,
    utm_medium: m.utm_medium,
    utm_campaign: m.utm_campaign,
    utm_term: m.utm_term,
    utm_content: m.utm_content,
    gclid: m.gclid,
    gbraid: m.gbraid,
    wbraid: m.wbraid,
    msclkid: m.msclkid,
    consent_analytics: bool(m.consent_analytics),
    consent_ads: bool(m.consent_ads),
    consent_marketing: bool(m.consent_marketing),
    consent_source: m.consent_source,
  };
  for (const k of Object.keys(payload)) if (payload[k] === undefined || payload[k] === "") delete payload[k];

  try {
    const res = await fetch(CRM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("order CRM ingest failed", res.status);
  } catch (err) {
    console.error("order CRM ingest error", err);
  }
}
