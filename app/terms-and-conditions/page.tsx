import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms governing the use of the More Visible website and the basis on which we provide digital marketing services.",
  alternates: { canonical: "/terms-and-conditions" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    heading: "1. Introduction",
    paragraphs: [
      `These terms and conditions govern your use of the ${siteConfig.name} website and set out the general terms on which we provide our services. By using our website, you agree to these terms. Service-specific terms are agreed in individual proposals or contracts.`,
    ],
  },
  {
    heading: "2. Website Use",
    paragraphs: [
      "The content on this website is provided for general information purposes. You may not misuse the website, attempt unauthorized access, or reproduce content for commercial purposes without our written consent. We may update or withdraw website content at any time.",
    ],
  },
  {
    heading: "3. Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, all content, branding, design and code on this website belong to More Visible or are used under license. Client work showcased with permission remains the property of the respective clients. All rights not expressly granted are reserved.",
    ],
  },
  {
    heading: "4. Services & Engagements",
    paragraphs: [
      "Our services are provided under agreed proposals or statements of work that describe scope, deliverables, timelines and fees. Changes to scope are handled through a documented change process. Specific commercial terms are governed by the relevant agreement, which prevails over these general terms.",
    ],
  },
  {
    heading: "5. Fees & Payment",
    paragraphs: [
      "Fees, payment schedules and any applicable taxes are set out in the relevant proposal or invoice. Unless otherwise agreed, invoices are due within the stated payment terms. Late payments may pause work on the engagement.",
    ],
  },
  {
    heading: "6. Client Responsibilities",
    paragraphs: [
      "Timely provision of information, access, approvals and materials reasonably needed for delivery. Delays in client inputs may affect timelines, and we will communicate any impact promptly.",
    ],
  },
  {
    heading: "7. No Guarantees of Specific Results",
    paragraphs: [
      "Digital marketing outcomes depend on many factors outside any agency's control, including market conditions, platform algorithms and competitor activity. While we commit to professional execution and transparent reporting, we do not guarantee specific rankings, traffic or sales figures.",
    ],
  },
  {
    heading: "8. Demonstration Content",
    paragraphs: [
      "Client names, case studies, testimonials, team profiles and results shown on this website are demonstration content for design and marketing purposes unless explicitly identified otherwise. They must not be relied upon as verified client statements.",
    ],
  },
  {
    heading: "9. Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, More Visible shall not be liable for indirect, incidental or consequential damages arising from the use of this website or our services. Our aggregate liability under any engagement is limited as set out in the relevant agreement.",
    ],
  },
  {
    heading: "10. Changes to These Terms",
    paragraphs: [
      "We may update these terms from time to time. Changes take effect when posted on this page. Continued use of the website after changes constitutes acceptance of the revised terms.",
    ],
  },
  {
    heading: "11. Governing Law & Contact",
    paragraphs: [
      `These terms are governed by the laws of ${siteConfig.address.country}. Questions about these terms can be sent to ${siteConfig.email} or by post to ${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.country}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms and Conditions"
        description="The terms governing your use of this website and the basis on which we work with our clients."
        crumbs={[{ label: "Terms & Conditions" }]}
        compact
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="mb-10 max-w-3xl text-sm text-brand-ink/55">
            Last updated: December 2026. These terms apply to the {siteConfig.name} website.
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

      <CtaBand title="Let's Work *Together*" text="Have a question about how we work? We're an email away." secondaryLabel="Contact Us" secondaryHref="/contact" />
    </>
  );
}
