"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/store";

type Props = {
  product: Product;
  emoji: string;
  /** Where the product is sold: an event store or a sport store. */
  source: { type: "event" | "sport"; name: string };
};

export default function ProductCard({ product, emoji, source }: Props) {
  const [size, setSize] = useState<string | null>(null);

  const params = new URLSearchParams({
    item: product.name,
    [source.type]: source.name,
    price: String(product.price),
    sizes: product.sizes.join(","),
  });
  if (size) params.set("size", size);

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
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Select Size
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Size">
            {product.sizes.map((s) => {
              const selected = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSize(selected ? null : s)}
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
        <Link
          href={`/store/order?${params.toString()}`}
          className="block w-full bg-[#00693e] text-white text-center font-semibold py-2.5 rounded hover:bg-[#005a34] transition-colors text-sm"
        >
          Order This Item
        </Link>
      </div>
    </div>
  );
}
