// Online store settings shared by the cart (browser) and checkout (server).
// Prices come from data/store.ts; shipping prices are set here.

import { events, sports, type Product } from "@/data/store";

/**
 * Shipping options offered at checkout, in cents. Flat per order, whatever is
 * in the cart. Review monthly: shipping collected (after Stripe's 2.9% fee)
 * should cover postage + mailers; if it drops below about 97%, raise the price.
 * "days" is the delivery estimate Stripe shows at checkout, in business days,
 * including a day or two to pack.
 */
export const SHIPPING_OPTIONS = [
  {
    id: "ground",
    label: "Standard shipping (USPS Ground Advantage)",
    amount: 995,
    days: [4, 8] as const,
  },
  {
    id: "priority",
    label: "Priority shipping (USPS Priority Mail)",
    amount: 1595,
    days: [3, 5] as const,
  },
  {
    id: "pickup",
    label: "Free pickup at our Lebanon, NH shop (we'll email when it's ready)",
    amount: 0,
    days: null,
  },
] as const;

/** Most of any one item per order, and most different items per cart. */
export const MAX_QTY = 25;
export const MAX_LINES = 20;

export type CartLine = { id: string; size: string; qty: number };

export type StoreItem = {
  product: Product;
  /** Event or sport the product is sold under, e.g. "Hank Tenney Classic 2026". */
  source: string;
};

const catalog = new Map<string, StoreItem>();
for (const e of events) for (const p of e.products) catalog.set(p.id, { product: p, source: e.name });
for (const s of sports) for (const p of s.products) catalog.set(p.id, { product: p, source: s.name });

export function findProduct(id: string): StoreItem | undefined {
  return catalog.get(id);
}

/** Drops anything that isn't a real product and size, and caps quantities. */
export function cleanCart(lines: unknown): CartLine[] {
  if (!Array.isArray(lines)) return [];
  const out: CartLine[] = [];
  for (const l of lines) {
    if (!l || typeof l !== "object") continue;
    const { id, size, qty } = l as Record<string, unknown>;
    if (typeof id !== "string" || typeof size !== "string") continue;
    const item = findProduct(id);
    if (!item || !item.product.sizes.includes(size as Product["sizes"][number])) continue;
    const n = Math.floor(Number(qty));
    if (!Number.isFinite(n) || n < 1) continue;
    const existing = out.find((x) => x.id === id && x.size === size);
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + n);
    else out.push({ id, size, qty: Math.min(MAX_QTY, n) });
  }
  return out.slice(0, MAX_LINES);
}

export const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;

/** Short order number shown to Brian and the customer, from the Stripe session ID. */
export const orderNumber = (sessionId: string) => `BGT-${sessionId.slice(-8).toUpperCase()}`;
