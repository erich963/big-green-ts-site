import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import EventForm from "@/components/forms/EventForm";

export const metadata: Metadata = pageMeta(
  "Book an Event | Big Green T's",
  "Book on-site event apparel and live personalization from Big Green T's for your tournament, regatta, or community event.",
  "/events/contact",
);

export default function EventContactPage() {
  return (
    <section className="section bg-white">
      <div className="container-content max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Book an Event
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          Tell us about your event and we&apos;ll follow up to plan the
          apparel and on-site setup. The more lead time, the better.
        </p>
        <EventForm />
      </div>
    </section>
  );
}
