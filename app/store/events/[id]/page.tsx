import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import { notFound } from "next/navigation";
import { events, isEventFeatured, daysRemaining } from "@/data/store";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const event = events.find((e) => e.id === params.id);
  if (!event) return { title: "Event Not Found | Big Green T's" };
  return pageMeta(`${event.name} | Big Green T's Store`, event.description, `/store/events/${event.id}`);
}

export default function EventStorePage({ params }: { params: { id: string } }) {
  const event = events.find((e) => e.id === params.id);
  if (!event) notFound();

  const featured = isEventFeatured(event);
  const remaining = daysRemaining(event);

  return (
    <>
      {/* ── HEADER ── */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container-content">
          <Link
            href="/store"
            className="text-sm text-[#00693e] font-medium hover:underline mb-4 inline-flex items-center gap-1"
          >
            &larr; Back to Store
          </Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mt-3">
            <div className="md:flex-1">
              <p className="text-[#00693e] font-semibold text-sm uppercase tracking-widest mb-2">
                {event.sport}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                {event.name}
              </h1>
              <p className="text-gray-600 max-w-xl">{event.description}</p>
            </div>
            {featured && (
              <div className="bg-[#e8f5ee] border border-[#00693e]/20 rounded-lg px-4 py-3 text-sm shrink-0">
                <p className="font-semibold text-[#00693e]">Available Now</p>
                <p className="text-gray-600 text-xs mt-0.5">
                  {remaining} day{remaining !== 1 ? "s" : ""} remaining
                </p>
              </div>
            )}
            {!featured && (
              <div className="bg-gray-100 rounded-lg px-4 py-3 text-sm shrink-0">
                <p className="font-semibold text-gray-600">Past Event</p>
                <p className="text-gray-400 text-xs mt-0.5">
                  Limited stock may remain
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="section bg-white">
        <div className="container-content">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {event.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                emoji={"👕"}
                source={{ type: "event", name: event.name }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ORDER NOTE ── */}
      <div className="border-t border-gray-200 bg-gray-50 py-6">
        <div className="container-content">
          <p className="text-sm text-gray-500 text-center max-w-lg mx-auto">
            Orders are processed over the phone. After submitting your request,
            Brian will reach out to confirm availability and process payment via
            Square.
          </p>
        </div>
      </div>
    </>
  );
}
