import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  LayoutTemplate,
  LucideIcon,
  Webhook,
  Wrench,
} from "lucide-react";
import { Section } from "@/components/ui";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business website development, landing page development, custom web applications, API & payment integrations, and website maintenance by NEXA DIGITAL.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | NEXA DIGITAL",
    description:
      "Focused web development services: business websites, landing pages, custom web apps, API & payment integrations, and ongoing maintenance.",
    url: "/services",
  },
};

const iconMap: Record<string, LucideIcon> = {
  Globe,
  LayoutTemplate,
  Code2,
  Webhook,
  Wrench,
};

export default function ServicesPage() {
  const processSteps = [
    {
      step: "1",
      title: "Scope & Discovery",
      description:
        "We clarify your goals, target audience, required pages, and integrations before outlining deliverables.",
    },
    {
      step: "2",
      title: "Structure & Layout",
      description:
        "We map out responsive page sections, user journeys, and clear calls to action for both mobile and desktop.",
    },
    {
      step: "3",
      title: "Development",
      description:
        "We build using clean TypeScript, Next.js, Tailwind CSS, and backend APIs where needed.",
    },
    {
      step: "4",
      title: "Validation & QA",
      description:
        "We test forms, navigation links, SEO metadata, responsiveness, and production build health.",
    },
    {
      step: "5",
      title: "Launch & Handoff",
      description:
        "We deploy your project and share clear documentation for environment variables and upkeep.",
    },
    {
      step: "6",
      title: "Maintenance",
      description:
        "Optional ongoing support for content updates, bug fixes, dependency upkeep, and refinements.",
    },
  ];

  const techGroups = [
    {
      category: "Frontend",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML & CSS"],
    },
    {
      category: "Backend & Data",
      technologies: ["FastAPI", "Python", "MongoDB", "REST APIs", "WebSockets", "JWT Auth"],
    },
    {
      category: "AI & Integrations",
      technologies: ["Whisper", "Payment Gateways", "Webhooks", "Email APIs", "Vercel Deployment"],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-20 pb-14 lg:pt-24 lg:pb-16" background="default">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-pill mb-5">Services</div>
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold mb-5 text-white tracking-tight">
            Focused Services Built for{" "}
            <span className="gradient-text">Real Delivery</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1B5] leading-relaxed">
            Five core services covering business websites, landing pages, custom
            web applications, integrations, and ongoing maintenance.
          </p>
        </div>
      </Section>

      {/* Services List */}
      <Section background="elevated">
        <div className="space-y-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Code2;

            return (
              <div
                key={service.id}
                className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="icon-tile w-13 h-13 rounded-xl flex items-center justify-center mb-5">
                      <Icon size={26} className="text-white" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                      {service.title}
                    </h2>
                    <p className="text-[15.5px] text-[#A1A1B5] leading-relaxed mb-6 max-w-xl">
                      {service.description}
                    </p>
                    <Link
                      href="/contact"
                      className="btn-purple inline-flex items-center gap-2 h-10 px-5 rounded-lg text-[13.5px] font-semibold group"
                    >
                      Request This Service
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8">
                    <h3 className="text-[14px] font-semibold text-white uppercase tracking-wider mb-4">
                      What Is Included
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2
                            size={18}
                            className="text-[#A855F7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-[14px] text-[#D4D4E4]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Process */}
      <Section background="default">
        <div className="text-center mb-12">
          <div className="section-pill mb-4">Workflow</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-[15px] text-[#A1A1B5] max-w-2xl mx-auto">
            A clear, predictable path from initial brief to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {processSteps.map((step) => (
            <div key={step.step} className="glass-card rounded-xl p-6">
              <div className="w-9 h-9 rounded-full icon-tile flex items-center justify-center mb-4">
                <span className="text-white font-bold text-sm">{step.step}</span>
              </div>
              <h3 className="text-[17px] font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[13.5px] text-[#9E9EB5] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Core Stack */}
      <Section background="elevated">
        <div className="text-center mb-12">
          <div className="section-pill mb-4">Stack</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Core <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-[15px] text-[#A1A1B5] max-w-2xl mx-auto">
            Practical tools demonstrated across our live work and production builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {techGroups.map((group) => (
            <div key={group.category} className="glass-card rounded-xl p-6">
              <h3 className="text-[17px] font-semibold text-white mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.technologies.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-white/[0.05] text-[12.5px] text-[#D4D4E4] border border-white/[0.09]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="default">
        <div
          className="relative overflow-hidden rounded-2xl p-8 sm:p-12 text-center"
          style={{
            background:
              "linear-gradient(100deg, #5B21B6 0%, #7C3AED 48%, #9333EA 100%)",
          }}
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Need Help Scoping Your Website or App?
            </h2>
            <p className="text-[15.5px] text-white/90 mb-7">
              Share your goals and we will reply with honest feedback on scope,
              approach, and next steps.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-lg bg-white text-[#4C1D95] text-[14px] font-semibold shadow-lg hover:bg-purple-50 transition-colors"
            >
              Get in Touch
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
