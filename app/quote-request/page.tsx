import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = pageMeta(
  "Request a Quote | Big Green T's",
  "Request a quote for custom screen printing and embroidery from Big Green T's in Lebanon, NH.",
  "/quote-request",
);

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
