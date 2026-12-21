import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Code2,
  Eye,
  Heart,
  Lightbulb,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { Section, Card } from "@/components/ui";
import { STUDIO_PILLARS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NEXA DIGITAL is a focused digital development studio specializing in business websites, landing pages, custom web applications, API integrations, and website maintenance.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | NEXA DIGITAL",
    description:
      "Learn about NEXA DIGITAL — a focused digital development studio prioritizing clean engineering, honest scope, and direct collaboration.",
    url: "/about",
  },
};

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Quality Craft",
      description:
        "Clean visual hierarchy, responsive layouts, and maintainable code that stays easy to update over time.",
    },
    {
      icon: Users,
      title: "Direct Collaboration",
      description:
        "Straightforward communication without unnecessary layers so requirements stay clear from start to launch.",
    },
    {
      icon: Lightbulb,
      title: "Practical Engineering",
      description:
        "Choosing proven technologies suited to the problem rather than adding unnecessary complexity.",
    },
    {
      icon: Heart,
      title: "Real Ownership",
      description:
        "Treating every project carefully and standing behind the work after handoff with optional maintenance.",
    },
    {
      icon: Code2,
      title: "Modern Web Foundations",
      description:
        "Building on Next.js, React, TypeScript, Tailwind CSS, FastAPI, and MongoDB where they fit the use case.",
    },
    {
      icon: Shield,
      title: "Transparency",
      description:
        "Being honest about scope, timelines, and capabilities—including clearly labeling concept work vs. live projects.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-20 pb-16 lg:pt-24 lg:pb-20" background="default">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-pill mb-5">About NEXA DIGITAL</div>
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold mb-5 text-white tracking-tight">
            A Focused Digital{" "}
            <span className="gradient-text">Development Studio</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1B5] leading-relaxed">
            NEXA DIGITAL is an independent, focused web development studio built
            to help businesses launch fast, credible websites, high-clarity
            landing pages, and custom full-stack web applications without agency
            bloat or exaggerated claims.
          </p>
        </div>

        {/* Studio Pillars (replacing unverified numeric stats) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {STUDIO_PILLARS.map((pillar) => (
            <div key={pillar.title} className="glass-card rounded-xl p-5">
              <h2 className="text-[16px] font-semibold text-white mb-1.5">
                {pillar.title}
              </h2>
              <p className="text-[13px] text-[#9E9EB5] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Mission & Approach */}
      <Section background="elevated">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <Card className="glass-card p-8 border-white/10">
            <div className="icon-tile w-12 h-12 rounded-xl flex items-center justify-center mb-5">
              <Target size={24} className="text-white" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Our Focus</h2>
            <p className="text-[#A1A1B5] leading-relaxed text-[15px]">
              We concentrate on work we can genuinely execute well: business
              websites, focused landing pages, custom web applications, API and
              payment integrations, and ongoing website maintenance. Keeping the
              scope clear allows reliable delivery and clean code.
            </p>
          </Card>

          <Card className="glass-card p-8 border-white/10">
            <div className="icon-tile w-12 h-12 rounded-xl flex items-center justify-center mb-5">
              <Eye size={24} className="text-white" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">How We Communicate</h2>
            <p className="text-[#A1A1B5] leading-relaxed text-[15px]">
              No inflated metrics, invented reviews, or vague agency promises.
              Every engagement starts with a realistic discussion of your goals,
              technical requirements, deliverables, and what is required for a
              smooth launch.
            </p>
          </Card>
        </div>
      </Section>

      {/* Working Process */}
      <Section background="default">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-pill mb-4">Process</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              How We <span className="gradient-text">Work</span>
            </h2>
            <p className="text-[15px] text-[#A1A1B5]">
              A straightforward workflow built for clarity and momentum.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Scoping & Requirements",
                description:
                  "We align on the pages, user flows, integrations, and technical constraints before writing code.",
              },
              {
                title: "Structure & Interface",
                description:
                  "Information hierarchy, mobile responsiveness, and clear conversion paths come before decorative polish.",
              },
              {
                title: "Focused Development",
                description:
                  "Clean implementation using modern web tooling with validation, accessible markup, and SEO fundamentals.",
              },
              {
                title: "Review & Testing",
                description:
                  "Checking links, responsiveness, forms, error states, and build stability before deployment.",
              },
              {
                title: "Handoff & Optional Maintenance",
                description:
                  "Clear deployment and ongoing support if you want help with updates, fixes, or future improvements.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-4 p-5 rounded-xl glass-card"
              >
                <div className="shrink-0">
                  <div className="w-9 h-9 rounded-full icon-tile flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[16.5px] font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#9E9EB5] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Principles */}
      <Section background="elevated">
        <div className="text-center mb-12">
          <div className="section-pill mb-4">Values</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Operating <span className="gradient-text">Principles</span>
          </h2>
          <p className="text-[15px] text-[#A1A1B5] max-w-2xl mx-auto">
            The standards guiding every website and web application we build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="glass-card rounded-xl p-6">
                <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/15 border border-[#A855F7]/30 flex items-center justify-center mb-4">
                  <Icon
                    size={20}
                    className="text-[#C084FC]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[17px] font-semibold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-[13.5px] text-[#9E9EB5] leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="btn-purple inline-flex items-center justify-center gap-2 h-11 px-7 rounded-lg text-[14px] font-semibold"
          >
            Start a Conversation
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
