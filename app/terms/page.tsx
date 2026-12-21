import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Website usage terms and portfolio transparency notice for NEXA DIGITAL.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | NEXA DIGITAL",
    description:
      "Website usage terms and portfolio transparency notice for NEXA DIGITAL.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-24" background="default">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <div className="section-pill mb-4">Legal</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Terms of Service
          </h1>
          <p className="text-[14.5px] text-[#A1A1B5]">
            Basic terms covering the use of this {COMPANY_INFO.name} website.
          </p>
        </div>

        <div className="space-y-6 text-[14.5px] text-[#CFCFE2] leading-relaxed">
          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              1. Informational Website
            </h2>
            <p className="text-[#A1A1B5]">
              Content on this website provides general information about our
              services and sample work. Submitting a contact inquiry does not
              create a binding contract; all project work is governed by a
              written scope and agreement.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              2. Live Projects vs. Concept Work
            </h2>
            <p className="text-[#A1A1B5]">
              Projects marked &ldquo;Live Project&rdquo; represent real deployed
              applications. Items labeled &ldquo;Concept Project&rdquo; are
              fictional UI demonstrations created for portfolio presentation.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              3. External Links
            </h2>
            <p className="text-[#A1A1B5]">
              This site links to external services such as Vercel deployments
              and GitHub repositories. We are not responsible for external
              platform uptime or third-party terms.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">4. Questions</h2>
            <p className="text-[#A1A1B5]">
              Questions regarding these terms can be sent to{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-[#C084FC] hover:underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              or via our{" "}
              <Link href="/contact" className="text-[#C084FC] hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
