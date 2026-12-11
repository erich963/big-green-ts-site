"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CART_EVENT, readCart, writeCart } from "@/lib/cart";
import { dollars, findProduct, MAX_QTY, SHIPPING_OPTIONS, type CartLine } from "@/lib/shop";
import { checkoutTracking } from "@/lib/crm";
import { pushEcommerce } from "@/lib/ecommerce";

const shippingPrice = (id: string) => dollars(SHIPPING_OPTIONS.find((o) => o.id === id)!.amount);

export default function CartView() {
  const [lines, setLines] = useState<CartLine[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const sync = () => setLines(readCart());
    sync();
    window.addEventListener(CART_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CART_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (lines === null) return null; // first render, before the cart is read

  if (lines.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-6">Your cart is empty.</p>
        <Link href="/store" className="btn-primary">
          Shop the Store
        </Link>
      </div>
    );
  }

  const rows = lines.map((l) => ({ ...l, item: findProduct(l.id)! }));
  const subtotal = rows.reduce((sum, r) => sum + r.item.product.price * 100 * r.qty, 0);

  const setQty = (index: number, qty: number) =>
    writeCart(lines.map((l, i) => (i === index ? { ...l, qty } : l)).filter((l) => l.qty > 0));

  async function checkout() {
    setBusy(true);
    setError("");
    pushEcommerce("begin_checkout", {
      value: subtotal / 100,
      items: rows.map((r) => ({
        item_id: r.id,
        item_name: r.item.product.name,
        item_variant: r.size,
        item_category: r.item.source,
        price: r.item.product.price,
        quantity: r.qty,
      })),
    });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, tracking: checkoutTracking() }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error || "We couldn't start checkout. Please try again.");
    } catch {
      setError("We couldn't reach checkout. Check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <div>
      <ul className="divide-y divide-gray-200 border-y border-gray-200">
        {rows.map((r, i) => (
          <li key={`${r.id}-${r.size}`} className="py-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{r.item.product.name}</p>
              <p className="text-sm text-gray-500">
                Size {r.size} · {r.item.source}
              </p>
              <p className="text-sm text-gray-500">${r.item.product.price} each</p>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-6">
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${r.item.product.name}`}
                  onClick={() => setQty(i, r.qty - 1)}
                  className="px-3 py-1 text-gray-600 hover:text-[#00693e]"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">{r.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${r.item.product.name}`}
                  onClick={() => setQty(i, Math.min(MAX_QTY, r.qty + 1))}
                  className="px-3 py-1 text-gray-600 hover:text-[#00693e]"
                >
                  +
                </button>
              </div>
              <p className="w-20 text-right font-semibold text-gray-900">
                {dollars(r.item.product.price * 100 * r.qty)}
              </p>
              <button
                type="button"
                onClick={() => setQty(i, 0)}
                className="text-sm text-gray-500 hover:text-red-600 underline"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-end gap-2">
        <p className="text-lg">
          Subtotal: <span className="font-bold">{dollars(subtotal)}</span>
        </p>
        <p className="text-sm text-gray-500 text-right max-w-sm">
          Shipping is a flat {shippingPrice("ground")} per order ({shippingPrice("priority")} for
          Priority), or pick up free at our Lebanon, NH shop. You&apos;ll choose at checkout.
        </p>
        {error && (
          <p className="text-sm text-red-600 text-right max-w-sm" role="alert">
            {error}
          </p>
        )}
        <button type="button" onClick={checkout} disabled={busy} className="btn-primary mt-3 disabled:opacity-60">
          {busy ? "Starting checkout…" : "Check Out"}
        </button>
        <Link href="/store" className="text-sm text-[#00693e] hover:underline mt-1">
          &larr; Keep shopping
        </Link>
      </div>
    </div>
  );
}
