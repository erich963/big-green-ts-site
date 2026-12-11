import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { checkoutEnabled, loadOrder, validSlipToken, type Order } from "@/lib/stripe";
import PrintButton from "@/components/store/PrintButton";

export const metadata: Metadata = {
  title: "Packing Slip | Big Green T's",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

// Printable packing slip, linked from Brian's order email. The link carries a
// signature (?t=...) so order details aren't viewable by guessing a URL.
export default async function PackingSlipPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { t?: string };
}) {
  if (!checkoutEnabled() || !/^cs_[A-Za-z0-9_]+$/.test(params.id)) notFound();
  if (!validSlipToken(params.id, searchParams.t || "")) notFound();

  let order: Order;
  try {
    order = await loadOrder(params.id);
  } catch {
    notFound();
  }
  const totalItems = order.lines.reduce((n, l) => n + l.qty, 0);

  return (
    <section className="bg-white py-8 print:py-0">
      <div className="max-w-2xl mx-auto px-6 print:px-0">
        <div className="flex justify-end mb-6 print:hidden">
          <PrintButton />
        </div>

        <div className="flex items-start justify-between gap-6 border-b-2 border-gray-900 pb-4">
          <div>
            <Image src="/logo-header.png" alt="Big Green T's" width={674} height={276} className="h-14 w-auto" />
            <p className="text-xs text-gray-600 mt-2 leading-snug">
              85 Mechanic Street, Lebanon, NH 03766
              <br />
              (603) 448-5261 · biggreents.com
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">Packing Slip</p>
            <p className="font-mono text-lg">{order.number}</p>
            <p className="text-sm text-gray-600">
              {order.created.toLocaleDateString("en-US", {
                timeZone: "America/New_York",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 py-5 border-b border-gray-300 text-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-1">
              {order.isPickup ? "Pickup" : "Ship To"}
            </p>
            {order.isPickup ? (
              <p className="font-semibold">{order.customer.name} - picking up at the shop</p>
            ) : order.shipTo ? (
              <>
                <p className="font-semibold">{order.shipTo.name}</p>
                {order.shipTo.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </>
            ) : (
              <p>No address on file</p>
            )}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-1">Shipping</p>
            <p className="font-semibold">{order.shippingMethod}</p>
            {order.customer.phone && <p>{order.customer.phone}</p>}
            {order.customer.email && <p className="break-all">{order.customer.email}</p>}
          </div>
        </div>

        <table className="w-full text-sm mt-5">
          <thead>
            <tr className="border-b border-gray-900 text-left">
              <th className="py-2 w-10">✓</th>
              <th className="py-2 w-14">Qty</th>
              <th className="py-2">Item</th>
              <th className="py-2 w-16">Size</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((l, i) => (
              <tr key={i} className="border-b border-gray-200 align-top">
                <td className="py-3">
                  <span className="inline-block w-4 h-4 border border-gray-500" />
                </td>
                <td className="py-3 font-bold text-base">{l.qty}</td>
                <td className="py-3">
                  <p className="font-semibold">{l.name}</p>
                  {l.source && <p className="text-gray-500 text-xs">{l.source}</p>}
                </td>
                <td className="py-3 font-bold text-base">{l.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-right mt-3">
          Total items: <span className="font-bold">{totalItems}</span>
        </p>

        <p className="text-sm text-gray-600 text-center mt-10">
          Thanks for supporting a family-owned shop since 1987! Questions about your order? Call
          (603) 448-5261.
        </p>
      </div>
    </section>
  );
}
