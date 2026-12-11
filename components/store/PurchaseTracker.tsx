"use client";

import { useEffect } from "react";
import { clearCart } from "@/lib/cart";
import { pushEcommerce, type GaItem } from "@/lib/ecommerce";

type Props = { transactionId: string; value: number; shipping: number; tax: number; items: GaItem[] };

/** On the order confirmation page: empties the cart and sends the GA4 purchase event once. */
export default function PurchaseTracker({ transactionId, value, shipping, tax, items }: Props) {
  useEffect(() => {
    clearCart();
    const key = `bgt-purchase-${transactionId}`;
    try {
      if (sessionStorage.getItem(key)) return; // page reloaded: don't count the sale twice
      sessionStorage.setItem(key, "1");
    } catch {
      // Storage blocked: send anyway (GA4 also dedupes on transaction_id).
    }
    pushEcommerce("purchase", { transaction_id: transactionId, value, shipping, tax, items });
  }, [transactionId, value, shipping, tax, items]);
  return null;
}
