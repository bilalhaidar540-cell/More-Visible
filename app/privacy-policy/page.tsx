import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How More Visible collects, uses and protects your personal information — transparency and data protection commitments.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    heading: "1. Information We Collect",
    paragraphs: [
      "We collect information you provide directly to us — such as when you fill out our contact form, subscribe to updates, apply for a role or communicate with us. This may include your name, email address, phone number, company name, project details and any other information you choose to share.",
      "We also collect limited technical information automatically when you visit our website, including your browser type, device information, IP address and pages visited, through analytics and similar technologies.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    paragraphs: [
      "We use the information we collect to respond to your enquiries, provide and improve our services, communicate with you about projects, send relevant marketing communications where you have consented, and maintain the security and performance of our website.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    heading: "3. Legal Basis for Processing",
    paragraphs: [
      "Where applicable data protection laws require a legal basis, we rely on your consent (for example, when you submit a contact form or subscribe to communications), the performance of a contract with you, our legitimate interests in operating and improving our business, and compliance with legal obligations.",
    ],
  },
  {
    heading: "4. Cookies & Analytics",
    paragraphs: [
      "Our website uses cookies and similar technologies to analyse usage and improve your experience. Essential cookies are necessary for the site to function; analytics cookies help us understand how visitors use the site so we can improve it. You can accept or reject non-essential cookies through the notice shown on your first visit.",
    ],
  },
  {
    heading: "5. How We Share Information",
    paragraphs: [
      "We may share information with trusted service providers who help us operate our business (such as hosting, analytics and email providers), subject to appropriate data protection commitments. We may also disclose information where required by law or to protect our rights and safety.",
    ],
  },
  {
    heading: "6. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as necessary to fulfil the purposes described in this policy, unless a longer retention period is required or permitted by law. When information is no longer needed, we delete or anonymise it securely.",
    ],
  },
  {
    heading: "7. Your Rights",
    paragraphs: [
      "Depending on your location, you may have rights to access, correct, delete or restrict the processing of your personal information, to object to certain processing, to data portability, and to withdraw consent at any time. To exercise any of these rights, contact us using the details below.",
    ],
  },
  {
    heading: "8. Data Security",
    paragraphs: [
      "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure or destruction. No method of transmission over the internet is completely secure, but we work to protect your information and review our practices regularly.",
    ],
  },
  {
    heading: "9. International Transfers",
    paragraphs: [
      "As an agency serving clients worldwide, your information may be processed in countries other than your own. Where we transfer personal information internationally, we take steps to ensure appropriate safeguards are in place.",
    ],
  },
  {
    heading: "10. Contact Us",
    paragraphs: [
      `If you have questions about this Privacy Policy or how we handle your information, contact us at ${siteConfig.email} or write to ${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.country}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters to us. This policy explains what information we collect, how we use it and the choices you have."
        crumbs={[{ label: "Privacy Policy" }]}
        compact
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="mb-10 max-w-3xl text-sm text-brand-ink/55">
            Last updated: December 2026. This policy applies to the {siteConfig.name} website and
            services.
          </p>
          <div className="max-w-3xl">
            {sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="font-display text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="mt-4 text-[15px] leading-[1.85] text-brand-ink/70">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Questions About Your *Privacy*?" text="Reach out any time — we're happy to help." secondaryLabel="Contact Us" secondaryHref="/contact" />
    </>
  );
}
