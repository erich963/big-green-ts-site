import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import { notFound } from "next/navigation";
import { sports } from "@/data/store";

export function generateStaticParams() {
  return sports.map((s) => ({ sport: s.id }));
}

export function generateMetadata({ params }: { params: { sport: string } }): Metadata {
  const sport = sports.find((s) => s.id === params.sport);
  if (!sport) return { title: "Not Found | Big Green T's" };
  return pageMeta(`${sport.name} Apparel | Big Green T's Store`, sport.description, `/store/sports/${sport.id}`);
}

export default function SportStorePage({ params }: { params: { sport: string } }) {
  const sport = sports.find((s) => s.id === params.sport);
  if (!sport) notFound();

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
          <div className="mt-3 flex flex-col md:flex-row items-center gap-4">
            <span className="text-5xl">{sport.emoji}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                {sport.name}
              </h1>
              <p className="text-gray-600">{sport.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="section bg-white">
        <div className="container-content">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sport.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                emoji={sport.emoji}
                source={{ type: "sport", name: sport.name }}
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
