import type { Metadata } from "next";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote | Big Green T's",
  description:
    "Request a quote for custom screen printing and embroidery from Big Green T's in Lebanon, NH.",
};

export default function QuoteRequestPage() {
  return (
    <section className="section bg-white">
      <div className="container-content max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Request a Quote
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          Tell us what you need and we&apos;ll get back to you with pricing.
        </p>
        <QuoteForm />
      </div>
    </section>
  );
}
