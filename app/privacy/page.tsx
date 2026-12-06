import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import CookieSettingsLink from "@/components/consent/CookieSettingsLink";
import { GTM_ID } from "@/lib/analytics";

export const metadata: Metadata = pageMeta(
  "Privacy Policy | Big Green T's",
  "How Big Green T's collects and uses information through biggreents.com.",
  "/privacy",
);

const LAST_UPDATED = "December 3, 2026";

const linkClass = "text-[#00693e] font-medium underline hover:text-[#004d2d]";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
      <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <section className="section bg-white">
      <div className="container-content max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

        <p className="mt-8 text-lg text-gray-700 leading-relaxed">
          Big Green T&apos;s respects your privacy. This policy explains how we
          collect and use information through our website.
        </p>

        <Section title="Information We Collect">
          <p>
            We collect information you provide when contacting us, requesting a
            quote, or placing an order, including contact information and order
            details. Our website may also collect browsing and device
            information through cookies and similar technologies.
          </p>
        </Section>

        <Section title="How We Use Your Information">
          <p>
            We use your information to respond to inquiries, fulfill orders,
            improve our services, and measure website and advertising
            performance. We share information with third-party service providers
            as needed to operate our business and comply with legal obligations.
          </p>
        </Section>

        <Section title="Cookies and Advertising">
          <p>
            We use Google Analytics and Google Ads to analyze website traffic and
            measure advertising performance. We and third-party providers,
            including Google, may use cookies and device identifiers to display
            advertisements across the internet based on previous visits to our
            website.
          </p>
          <p>
            You can manage your preferences through our website&apos;s{" "}
            {GTM_ID ? <CookieSettingsLink className={linkClass} /> : "Cookie Settings"}{" "}
            or{" "}
            <ExternalLink href="https://myadcenter.google.com/">
              Google&apos;s advertising settings
            </ExternalLink>
            . Learn more about{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              how Google uses your information
            </ExternalLink>
            .
          </p>
        </Section>

        <Section title="Data Protection and Retention">
          <p>
            We take your privacy seriously and take reasonable steps to protect
            your personal information. We retain information as needed for
            business and legal purposes. You may contact us with any questions
            or requests regarding your personal information.
          </p>
        </Section>

        <Section title="Contact Us">
          <p>
            Big Green T&apos;s
            <br />
            85 Mechanic Street, Lebanon, NH 03766
            <br />
            <a href="mailto:info@biggreents.com" className={linkClass}>
              info@biggreents.com
            </a>
            <br />
            <a href="tel:+16034485261" className={linkClass}>
              (603) 448-5261
            </a>
          </p>
        </Section>
      </div>
    </section>
  );
}
