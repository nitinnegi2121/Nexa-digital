import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NEXA DIGITAL handles contact form submissions and inquiry information.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | NEXA DIGITAL",
    description:
      "How NEXA DIGITAL handles contact form submissions and inquiry information.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-24" background="default">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <div className="section-pill mb-4">Legal</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-[14.5px] text-[#A1A1B5]">
            Clear, plain-language summary of how {COMPANY_INFO.name} handles
            information submitted through this website.
          </p>
        </div>

        <div className="space-y-6 text-[14.5px] text-[#CFCFE2] leading-relaxed">
          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              1. Information You Submit
            </h2>
            <p className="text-[#A1A1B5]">
              When you submit the contact form, we receive the name, email
              address, optional company name, and project message you enter.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              2. How We Use That Information
            </h2>
            <p className="text-[#A1A1B5]">
              We use your submitted details solely to review your inquiry and
              respond to you by email. We do not sell your personal information,
              rent it to third parties, or subscribe you to marketing lists.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              3. Third-Party Delivery Services
            </h2>
            <p className="text-[#A1A1B5]">
              When enabled, contact form submissions are transmitted via our
              configured email delivery provider (Resend) so your message can
              reach our monitored inbox. Hosting is provided by Vercel.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-white">
              4. Contact or Deletion Requests
            </h2>
            <p className="text-[#A1A1B5]">
              If you would like to update or delete a previous inquiry, email{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-[#C084FC] hover:underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              or return to the{" "}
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
