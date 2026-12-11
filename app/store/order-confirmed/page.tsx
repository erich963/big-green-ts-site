import type { Metadata } from "next";
import Link from "next/link";
import { checkoutEnabled, loadOrder, type Order } from "@/lib/stripe";
import { dollars } from "@/lib/shop";
import PurchaseTracker from "@/components/store/PurchaseTracker";

export const metadata: Metadata = {
  title: "Order Confirmed | Big Green T's",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function OrderConfirmedPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const id = searchParams.session_id || "";
  let order: Order | null = null;
  if (checkoutEnabled() && /^cs_[A-Za-z0-9_]+$/.test(id)) {
    try {
      order = await loadOrder(id);
    } catch {
      order = null;
    }
  }

  if (!order) {
    return (
      <section className="section bg-white">
        <div className="container-content max-w-xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Thanks for your order!</h1>
          <p className="text-gray-600 text-lg mb-8">
            Your receipt is on its way by email. Questions? Call{" "}
            <a href="tel:+16034485261" className="text-[#00693e] font-semibold underline">
              (603) 448-5261
            </a>
            .
          </p>
          <Link href="/store" className="btn-primary">
            Back to the Store
          </Link>
        </div>
      </section>
    );
  }

  const firstName = (order.customer.name || "").split(" ")[0];

  return (
    <section className="section bg-white">
      {order.paid && (
        <PurchaseTracker
          transactionId={order.number}
          value={(order.subtotal - order.discount) / 100}
          shipping={order.shipping / 100}
          tax={order.tax / 100}
          items={order.lines.map((l) => ({
            item_id: l.productId || l.name,
            item_name: l.name,
            item_variant: l.size,
            item_category: l.source,
            price: l.amount / 100 / l.qty,
            quantity: l.qty,
          }))}
        />
      )}
      <div className="container-content max-w-xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
          {order.paid
            ? `Thanks${firstName ? `, ${firstName}` : ""} - your order is in!`
            : "Thanks - your payment is processing."}
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Order <span className="font-semibold text-gray-900">{order.number}</span>
          {order.customer.email && (
            <>
              {" "}· A receipt is on its way to{" "}
              <span className="font-semibold text-gray-900">{order.customer.email}</span>
            </>
          )}
        </p>

        <div className="border border-gray-200 rounded-xl p-6">
          <ul className="divide-y divide-gray-100">
            {order.lines.map((l, i) => (
              <li key={i} className="py-3 flex justify-between gap-4 text-sm text-left">
                <span>
                  {l.qty} × {l.name}
                  {l.size && <span className="text-gray-500"> · Size {l.size}</span>}
                </span>
                <span className="font-medium">{dollars(l.amount)}</span>
              </li>
            ))}
          </ul>
          <dl className="border-t border-gray-200 mt-3 pt-3 space-y-1 text-sm text-left">
            <div className="flex justify-between">
              <dt className="text-gray-500">{order.shippingMethod}</dt>
              <dd>{dollars(order.shipping)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <dt className="text-gray-500">Discount</dt>
                <dd>-{dollars(order.discount)}</dd>
              </div>
            )}
            {order.tax > 0 && (
              <div className="flex justify-between">
                <dt className="text-gray-500">Tax</dt>
                <dd>{dollars(order.tax)}</dd>
              </div>
            )}
            <div className="flex justify-between font-bold text-base pt-1">
              <dt>Total</dt>
              <dd>{dollars(order.total)}</dd>
            </div>
          </dl>
        </div>

        <p className="text-gray-600 text-center mt-8">
          {order.isPickup
            ? "We'll email you when your order is ready to pick up at our Lebanon, NH shop."
            : "You'll get tracking info by email as soon as your order ships."}{" "}
          Questions? Call{" "}
          <a href="tel:+16034485261" className="text-[#00693e] font-semibold underline">
            (603) 448-5261
          </a>
          .
        </p>
        <div className="text-center mt-8">
          <Link href="/store" className="btn-primary">
            Back to the Store
          </Link>
        </div>
      </div>
    </section>
  );
}
