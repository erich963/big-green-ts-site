import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = pageMeta(
  "Big Green T's | Custom Screen Printing & Embroidery Since 1987",
  "Family-owned screen printing and embroidery in Lebanon, NH since 1987, serving the Upper Valley of NH and VT, plus event apparel in Richmond, VA.",
  "",
);

const trustLogos = [
  { src: "/wweft-logo.png", alt: "Wayne's World Event Final Tour" },
  { src: "/rowing-news-logo.png", alt: "Rowing News" },
  { src: "/lebanon-rec-logo.png", alt: "Lebanon Recreation Department" },
  { src: "/dartmouth-logo.png", alt: "Dartmouth College" },
  { src: "/hanover-rec-logo.png", alt: "Hanover Parks & Recreation" },
  { src: "/stateline-sports-logo.png", alt: "Stateline Sports" },
  { src: "/macs-maple-logo.png", alt: "Mac's Maple" },
  { src: "/mcnamara-dairy-logo.png", alt: "McNamara Dairy" },
  { src: "/edgewater-farm-logo.png", alt: "Edgewater Farm" },
  { src: "/burnham-logo.png", alt: "Burnham Boatslings" },
];

const audiences = [
  "Businesses",
  "Organizations",
  "Schools",
  "Sport Teams",
  "Rec Departments",
  "Community Events",
];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container-content grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] gap-10 lg:gap-14 items-center">
          <div>
            <p className="text-[#00693e] font-semibold text-sm uppercase tracking-widest mb-4 md:ml-0.5">
              Lebanon, NH &nbsp;·&nbsp; Richmond, VA
            </p>
            {/* Mobile: two centered lines, sized to the screen width so each fits. */}
            <h1 className="-mx-3 md:mx-0 tracking-tighter md:tracking-tight text-[clamp(1.5rem,calc((100vw-1.5rem)/11.4),2.25rem)] md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              <span className="block whitespace-nowrap md:inline md:whitespace-normal">Custom Screen Printing</span>{" "}
              <span className="block whitespace-nowrap md:inline md:whitespace-normal">&amp; Embroidery Since 1987</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Proudly serving local businesses, community organizations, rec
              departments, teams, and schools across the Upper Valley of Vermont
              and New Hampshire (and beyond), with dependable service, quality
              work, and sensible pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/quote-request" className="btn-primary text-center">
                Request a Quote
              </Link>
              <Link href="/events/contact" className="btn-outline text-center">
                Book an Event
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/shop-press.jpg"
              alt="Screen printing press with ink-covered screens in the Big Green T's shop"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-[#00693e] py-5 md:py-7">
        {/* Same width as the header bar, so the line spans logo to button. */}
        <div className="max-w-6xl mx-auto px-6">
          <ul className="flex flex-wrap justify-center lg:justify-between items-center gap-x-4 gap-y-1 text-white text-sm md:text-base lg:text-lg xl:text-xl font-medium tracking-wide">
            {audiences.flatMap((label, i) => [
              ...(i > 0
                ? [
                    <li key={`dot-${i}`} aria-hidden="true" className="hidden lg:block opacity-80">
                      ·
                    </li>,
                  ]
                : []),
              <li key={label}>{label}</li>,
            ])}
          </ul>
        </div>
      </section>

      {/* ── CUSTOMER LOGOS ── */}
      <section className="border-b border-gray-200 py-10 bg-white overflow-hidden">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest text-center mb-8">
          Trusted By
        </p>
        <div className="overflow-hidden">
          <div className="animate-marquee">
            {[...trustLogos, ...trustLogos].map((logo, i) => (
              <div key={i} className="inline-flex items-center justify-center mx-10 shrink-0 h-[160px] w-[240px]">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={600}
                  height={400}
                  className="max-h-full max-w-full object-contain transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section bg-white">
        <div className="container-content">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Services</h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-6 md:mb-10">
            {/* Screen Printing */}
            <div className="border border-gray-200 rounded-lg p-5 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Screen Printing
              </h3>
              <ul className="space-y-3 text-gray-600 mb-6">
                {[
                  "1-6 color prints with clean, consistent results",
                  "Perfect for teams, businesses, and event apparel",
                  "Soft, durable prints that hold up over time",
                  "Consistent quality across every order",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#00693e] mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/quote-request" className="btn-primary text-sm">
                Get a Quote
              </Link>
            </div>

            {/* Embroidery */}
            <div className="border border-gray-200 rounded-lg p-5 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Embroidery
              </h3>
              <ul className="space-y-3 text-gray-600 mb-6">
                {[
                  "Polos, hats, jackets, and premium apparel",
                  "Clean, durable stitching that holds up over time",
                  "Professional finish that elevates your brand",
                  "Sharp, high-detail results even on smaller designs",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#00693e] mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/services" className="btn-outline text-sm">
                Learn More
              </Link>
            </div>
          </div>

          {/* Events - full-width feature card */}
          <div className="border border-[#00693e] rounded-lg p-5 md:p-8 bg-[#f4fbf7]">
            <div className="inline-block bg-[#00693e] text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded mb-4">
              On-Site Events
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Hosting a Tournament or Large Event?
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6 max-w-2xl">
              We pre-print your event apparel and bring a professional setup to
              personalize names and numbers live - giving attendees something
              unique and adding a professional touch to your event.
            </p>
            <Link href="/event-merch" className="btn-primary text-sm">
              Learn About Events
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section className="section bg-gray-50 border-y border-gray-200">
        <div className="container-content">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              A Family Business Built on the Upper Valley
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              For nearly four decades, our family-owned and operated business
              has built long-lasting relationships throughout the community with
              dependable service, sensible pricing, and quality work done right.
            </p>
            <Link
              href="/about"
              className="text-[#00693e] font-semibold hover:underline"
            >
              Our story &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section bg-[#00693e]">
        <div className="container-content">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                heading: "Tell Us What You Need",
                body: "Send us your idea - apparel type, quantity, and design. We'll ask the right questions.",
              },
              {
                step: "2",
                heading: "Approve Your Order",
                body: "We'll confirm details, pricing, and a proof before anything goes to press.",
              },
              {
                step: "3",
                heading: "Get Your Apparel",
                body: "We produce your order and get it to you on time, every time.",
              },
            ].map(({ step, heading, body }) => (
              <div
                key={step}
                className="text-center bg-white/10 border border-white/20 rounded-xl p-8"
              >
                <div className="w-12 h-12 rounded-full bg-white text-[#00693e] font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {step}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{heading}</h3>
                <p className="text-green-100 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section bg-white border-t border-gray-100">
        <div className="container-content text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Reach out and we&apos;ll get back to you quickly. No pressure, no
            runaround - just straightforward answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote-request" className="btn-primary">
              Request a Quote
            </Link>
            <Link href="/events/contact" className="btn-outline">
              Book an Event
            </Link>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="bg-gray-100 border-t border-gray-200">
        <div className="container-content py-10">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
            Find Us
          </p>
          <p className="text-gray-700 font-medium mb-4">
            85 Mechanic Street, Lebanon, NH 03766
          </p>
          <div className="rounded-lg overflow-hidden border border-gray-200">
            <iframe
              src="https://maps.google.com/maps?q=85+Mechanic+Street,+Lebanon,+NH+03766&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Big Green T's - 85 Mechanic Street, Lebanon, NH"
            />
          </div>
        </div>
      </section>
    </>
  );
}
