import type { Metadata } from "next";
import CartView from "@/components/store/CartView";

export const metadata: Metadata = {
  title: "Your Cart | Big Green T's",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section className="section bg-white">
      <div className="container-content max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Your Cart</h1>
        <CartView />
      </div>
    </section>
  );
}
