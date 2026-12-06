import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = pageMeta(
  "Contact | Big Green T's",
  "Get in touch with Big Green T's, custom screen printing and embroidery in Lebanon, NH since 1987.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container-content">
          <p className="text-[#00693e] font-semibold text-sm uppercase tracking-widest mb-3">
            Let&apos;s Talk
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
            We&apos;ll get back to you quickly with a straight answer. No
            pressure, no runaround.
          </p>
        </div>
      </section>

      {/* ── CONTACT CONTENT ── */}
      <section className="section bg-white">
        <div className="container-content">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Get In Touch
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+16034485261"
                    className="text-gray-900 text-lg font-medium hover:text-[#00693e] transition-colors"
                  >
                    (603) 448-5261
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:info@biggreents.com"
                    className="text-gray-900 text-lg font-medium hover:text-[#00693e] transition-colors"
                  >
                    info@biggreents.com
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Location
                  </p>
                  <p className="text-gray-900 text-lg font-medium">
                    85 Mechanic Street
                    <br />
                    Lebanon, NH 03766
                  </p>
                </div>
              </div>

              <div className="mt-10 p-6 bg-gray-50 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Looking for pricing or event booking?
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <Link href="/quote-request" className="text-[#00693e] font-medium hover:underline">
                      Request a quote &rarr;
                    </Link>{" "}
                    for screen printing and embroidery orders.
                  </li>
                  <li>
                    <Link href="/events/contact" className="text-[#00693e] font-medium hover:underline">
                      Book an event &rarr;
                    </Link>{" "}
                    for on-site event apparel.
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
