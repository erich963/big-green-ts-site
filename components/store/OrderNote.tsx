import { SHIPPING_OPTIONS, dollars } from "@/lib/shop";

const price = (id: string) => dollars(SHIPPING_OPTIONS.find((o) => o.id === id)!.amount);

/** How ordering works, under the product grid on event and sport store pages. */
export default function OrderNote({ checkoutEnabled }: { checkoutEnabled: boolean }) {
  return (
    <div className="border-t border-gray-200 bg-gray-50 py-6">
      <div className="container-content">
        <p className="text-sm text-gray-500 text-center max-w-lg mx-auto">
          {checkoutEnabled ? (
            <>
              Pay securely online by card, Apple Pay or Google Pay. Shipping is a flat{" "}
              {price("ground")} per order ({price("priority")} for Priority), or pick up free at
              our Lebanon, NH shop.
            </>
          ) : (
            <>
              Orders are processed over the phone. After submitting your request, Brian will reach
              out to confirm availability and process payment via Square.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
