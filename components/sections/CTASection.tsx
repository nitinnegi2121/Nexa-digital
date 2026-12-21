import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Section } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

const CTASection: React.FC = () => {
  return (
    <Section noPadding className="pb-14 pt-4 sm:pb-16" background="default">
      <div
        className="relative overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-10 shadow-[0_24px_60px_-20px_rgba(124,58,237,0.6)]"
        style={{
          background:
            "linear-gradient(100deg, #5B21B6 0%, #7C3AED 48%, #9333EA 100%)",
        }}
      >
        {/* Subtle luminous overlays */}
        <div className="pointer-events-none absolute -top-16 right-1/4 w-72 h-72 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-[#C084FC]/30 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
          {/* Left Title */}
          <h2 className="text-2xl sm:text-[28px] lg:text-[30px] font-bold text-white leading-[1.2] tracking-tight lg:max-w-[340px] shrink-0">
            Ready to Transform Your Digital Presence?
          </h2>

          {/* Vertical Divider + Supporting Text */}
          <div className="lg:pl-8 lg:border-l lg:border-white/25 flex-1">
            <p className="text-[14px] sm:text-[14.5px] text-white/90 leading-[1.6] max-w-[380px]">
              Let&apos;s discuss your project and explore how we can help you
              achieve your business goals with innovative solutions.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-white text-[#4C1D95] text-[13.5px] font-semibold shadow-lg hover:bg-purple-50 transition-all duration-200 group"
            >
              Start Your Project
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-white/60 bg-white/10 text-white text-[13.5px] font-semibold hover:bg-white/20 transition-all duration-200"
            >
              <Mail size={15} aria-hidden="true" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CTASection;
