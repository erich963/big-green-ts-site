import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | Big Green T's",
  robots: { index: false, follow: false },
};

const MESSAGES: Record<string, { heading: string; body: string }> = {
  quote: {
    heading: "Thanks - your quote request is in.",
    body: "We'll review the details and get back to you with a straight answer on pricing and timeline.",
  },
  event: {
    heading: "Thanks - we got your event details.",
    body: "We'll reach out shortly to talk through your event, apparel, and on-site setup.",
  },
  order: {
    heading: "Thanks - your order request is in.",
    body: "Brian will call you to confirm your order and take payment over the phone.",
  },
  contact: {
    heading: "Thanks - your message is on its way.",
    body: "We'll get back to you quickly with a straight answer.",
  },
};

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: { form?: string };
}) {
  const msg = MESSAGES[searchParams.form ?? ""] ?? MESSAGES.contact;
  return (
    <section className="section bg-white">
      <div className="container-content max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{msg.heading}</h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-8">{msg.body}</p>
        <p className="text-gray-600 mb-8">
          Need us sooner? Call{" "}
          <a href="tel:+16034485261" className="text-[#00693e] font-semibold underline">
            (603) 448-5261
          </a>
          .
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
