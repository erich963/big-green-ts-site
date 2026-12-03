import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Big Green T's",
  description:
    "How Big Green T's collects, uses, and protects information submitted through biggreents.com.",
};

const EFFECTIVE_DATE = "December 3, 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
      <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-5 list-disc marker:text-[#00693e]">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#00693e] font-medium hover:underline"
    >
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
        <p className="text-sm text-gray-500">Effective {EFFECTIVE_DATE}</p>

        <p className="mt-8 text-lg text-gray-700 leading-relaxed">
          Big Green T&apos;s (&ldquo;we,&rdquo; &ldquo;us&rdquo;) is a family-owned
          screen printing and embroidery business in Lebanon, New Hampshire.
          This policy explains what information we collect through
          biggreents.com, how we use it, and the choices you have.
        </p>

        <Section title="Information you give us">
          <p>
            When you fill out a form on our site (quote request, event inquiry,
            contact message, or store order), we collect what you enter, which
            may include:
          </p>
          <List
            items={[
              "Your name, email address, and phone number",
              "Your school, team, business, or event name",
              "Project, event, and order details such as quantities, sizes, dates, and locations",
              "Anything else you include in your message",
            ]}
          />
          <p>
            We also receive any information you send us directly by email or
            share over the phone.
          </p>
        </Section>

        <Section title="Information collected automatically">
          <p>
            With your permission, we use cookies and similar technologies to
            understand how visitors use our site and to measure our advertising.
            Analytics and advertising cookies are only set after you click
            &ldquo;Accept&rdquo; in our cookie banner. This can
            include your browser and device type, pages viewed, how you arrived
            at our site (for example, a search or an ad), approximate location
            based on IP address, and whether you submitted a form after clicking
            an ad.
          </p>
          <p>The tools we use for this are:</p>
          <List
            items={[
              <>
                <strong>Google Tag Manager</strong>, which loads our analytics
                and advertising tags.
              </>,
              <>
                <strong>Google Analytics 4</strong>, which gives us aggregated
                reports on site traffic and usage.
              </>,
              <>
                <strong>Google Ads</strong>, which measures whether our ads lead
                to inquiries and may show our ads to people who have visited our
                site (remarketing).
              </>,
              <>
                <strong>Google Search Console</strong>, which reports how our
                site appears in Google Search. It does not place cookies on your
                device.
              </>,
            ]}
          />
          <p>
            Google&apos;s use of this data is governed by its own policy. See{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from sites that use its services
            </ExternalLink>
            .
          </p>
        </Section>

        <Section title="How we use your information">
          <List
            items={[
              "To respond to your questions and prepare quotes",
              "To plan events and process store orders, including calling you to confirm details and take payment",
              "To understand how our site is used and improve it",
              "To measure and improve our advertising",
              "To comply with legal obligations",
            ]}
          />
          <p>
            We do not sell your personal information, and we do not add you to
            a marketing email list from a form submission.
          </p>
        </Section>

        <Section title="Who we share it with">
          <p>
            We share information only with service providers that help us run
            the business, and only as needed for them to do so:
          </p>
          <List
            items={[
              <>
                <strong>Formspree</strong>, which receives form submissions and
                delivers them to our email
              </>,
              <>
                <strong>Google</strong>, which provides our email (Google
                Workspace), analytics, and advertising tools
              </>,
              <>
                <strong>Vercel</strong>, which hosts this website
              </>,
              <>
                <strong>Square</strong>, which processes card payments taken
                over the phone. Payment card details are never entered on this
                website.
              </>,
            ]}
          />
          <p>
            We may also disclose information if required by law or to protect
            our rights, customers, or others.
          </p>
        </Section>

        <Section title="Your choices">
          <List
            items={[
              <>
                <strong>Cookie banner:</strong> choose &ldquo;Accept&rdquo; or
                &ldquo;Decline&rdquo; when you first visit. You can change your
                choice anytime with the &ldquo;Cookie Settings&rdquo; link at the
                bottom of every page.
              </>,
              <>
                <strong>Global Privacy Control:</strong> if your browser sends a
                Global Privacy Control signal, we treat it as a decline and do
                not set analytics or advertising cookies.
              </>,
              <>
                You can also block or delete cookies in your browser settings.
                The site will still work.
              </>,
              <>
                You can opt out of Google Analytics with the{" "}
                <ExternalLink href="https://tools.google.com/dlpage/gaoptout">
                  Google Analytics opt-out browser add-on
                </ExternalLink>
                .
              </>,
              <>
                You can control personalized Google ads in{" "}
                <ExternalLink href="https://myadcenter.google.com/">
                  My Ad Center
                </ExternalLink>
                , or opt out of interest-based ads from many companies at{" "}
                <ExternalLink href="https://optout.aboutads.info/">
                  aboutads.info
                </ExternalLink>
                .
              </>,
              <>
                You can ask us to access, correct, or delete the information you
                have sent us by emailing{" "}
                <a
                  href="mailto:info@biggreents.com"
                  className="text-[#00693e] font-medium hover:underline"
                >
                  info@biggreents.com
                </a>
                .
              </>,
            ]}
          />
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep inquiry and order information for as long as we need it to
            serve you, keep business and tax records, and handle repeat orders.
            You can ask us to delete it at any time, unless we are required to
            keep it by law.
          </p>
        </Section>

        <Section title="Security">
          <p>
            Our site uses an encrypted (HTTPS) connection, and we limit access to
            your information to the people who need it to run the business. No
            method of transmission or storage is completely secure, but we take
            reasonable steps to protect your information.
          </p>
        </Section>

        <Section title="Children">
          <p>
            Our site is meant for adults, including parents, coaches, and event
            organizers ordering on behalf of youth teams. We do not knowingly
            collect personal information from children under 13. If you believe
            a child has sent us information, contact us and we will delete it.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this policy from time to time. The effective date at
            the top shows when it was last changed.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            Big Green T&apos;s
            <br />
            85 Mechanic Street, Lebanon, NH 03766
            <br />
            <a href="tel:+16034485261" className="text-[#00693e] font-medium hover:underline">
              (603) 448-5261
            </a>
            <br />
            <a
              href="mailto:info@biggreents.com"
              className="text-[#00693e] font-medium hover:underline"
            >
              info@biggreents.com
            </a>
          </p>
          <p className="pt-4">
            <Link href="/contact" className="text-[#00693e] font-medium hover:underline">
              &larr; Back to Contact
            </Link>
          </p>
        </Section>
      </div>
    </section>
  );
}
