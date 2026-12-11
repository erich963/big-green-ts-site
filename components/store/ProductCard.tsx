"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/store";
import { addToCart } from "@/lib/cart";
import { MAX_QTY } from "@/lib/shop";
import { pushEcommerce } from "@/lib/ecommerce";

type Props = {
  product: Product;
  emoji: string;
  /** Where the product is sold: an event store or a sport store. */
  source: { type: "event" | "sport"; name: string };
  /** True once Stripe is set up: Add to Cart instead of the order request form. */
  checkoutEnabled?: boolean;
};

export default function ProductCard({ product, emoji, source, checkoutEnabled }: Props) {
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [needSize, setNeedSize] = useState(false);
  const [added, setAdded] = useState(false);

  const params = new URLSearchParams({
    item: product.name,
    [source.type]: source.name,
    price: String(product.price),
    sizes: product.sizes.join(","),
  });
  if (size) params.set("size", size);

  function add() {
    if (!size) {
      setNeedSize(true);
      return;
    }
    addToCart({ id: product.id, size, qty });
    pushEcommerce("add_to_cart", {
      value: product.price * qty,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_variant: size,
          item_category: source.name,
          price: product.price,
          quantity: qty,
        },
      ],
    });
    setAdded(true);
    setQty(1);
  }

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      {/* Placeholder image */}
      <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-5xl mb-2">{emoji}</p>
          <p className="text-gray-400 text-xs">Photo coming soon</p>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-gray-900 text-lg mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{product.description}</p>
        <p className="text-[#00693e] font-bold text-xl mb-4">${product.price}</p>
        <div className="mb-5">
          <p
            className={`text-xs font-semibold uppercase tracking-wide mb-2 ${
              needSize && !size ? "text-red-600" : "text-gray-500"
            }`}
          >
            {needSize && !size ? "Choose a size" : "Select Size"}
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Size">
            {product.sizes.map((s) => {
              const selected = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSize(selected ? null : s);
                    setAdded(false);
                  }}
                  className={`border text-xs font-medium px-2 py-1 rounded transition-colors ${
                    selected
                      ? "bg-[#00693e] border-[#00693e] text-white"
                      : "border-gray-300 text-gray-700 hover:border-[#00693e] hover:text-[#00693e]"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {checkoutEnabled ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Qty</p>
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 text-gray-600 hover:text-[#00693e]"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                  className="px-3 py-1 text-gray-600 hover:text-[#00693e]"
                >
                  +
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={add}
              className="block w-full bg-[#00693e] text-white text-center font-semibold py-2.5 rounded hover:bg-[#005a34] transition-colors text-sm"
            >
              Add to Cart
            </button>
            {added && (
              <p className="text-sm text-center mt-3" role="status">
                Added to your cart.{" "}
                <Link href="/cart" className="text-[#00693e] font-semibold underline">
                  View cart &amp; check out
                </Link>
              </p>
            )}
          </>
        ) : (
          <Link
            href={`/store/order?${params.toString()}`}
            className="block w-full bg-[#00693e] text-white text-center font-semibold py-2.5 rounded hover:bg-[#005a34] transition-colors text-sm"
          >
            Order This Item
          </Link>
        )}
      </div>
    </div>
  );
}
