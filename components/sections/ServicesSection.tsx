"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  LayoutTemplate,
  LucideIcon,
  MessageSquare,
  Webhook,
  Wrench,
} from "lucide-react";
import { Section } from "@/components/ui";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  LayoutTemplate,
  Code2,
  Webhook,
  Wrench,
};

const ServicesSection: React.FC = () => {
  return (
    <Section
      id="services"
      noPadding
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      background="elevated"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] opacity-15 blur-[110px]"
        style={{ background: "radial-gradient(circle, #9333EA 0%, transparent 70%)" }}
      />

      {/* Section Header */}
      <motion.div
        className="relative z-10 text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="section-pill mb-4">What We Do</div>
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight mb-2.5">
          Our <span className="gradient-text">Services</span>
        </h2>
        <p className="text-[15px] text-[#A1A1B5]">
          Focused web development services tailored to practical business needs.
        </p>
      </motion.div>

      {/* 3×2 Grid: 5 focused services + 1 scoping CTA card */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((service, index) => {
          const Icon = iconMap[service.icon] || Code2;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-card rounded-xl p-6 flex items-start gap-4 group"
            >
              <div className="icon-tile w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Icon size={22} className="text-white" strokeWidth={2} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-[16.5px] font-semibold text-white mb-1.5 group-hover:text-[#D8B4FE] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[13px] text-[#9E9EB5] leading-[1.55] mb-3.5">
                  {service.description}
                </p>
                <ul className="space-y-1.5">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-[12.5px] text-[#CFCFE2]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#A855F7] shrink-0 fill-[#A855F7]/20"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}

        {/* Balanced 6th CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: SERVICES.length * 0.06 }}
          className="rounded-xl p-6 border border-dashed border-[#A855F7]/40 bg-[#8B5CF6]/[0.06] flex flex-col justify-between"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 border border-[#A855F7]/30 flex items-center justify-center mb-4">
              <MessageSquare size={20} className="text-[#D8B4FE]" aria-hidden="true" />
            </div>
            <h3 className="text-[16.5px] font-semibold text-white mb-1.5">
              Need a Specific Scope?
            </h3>
            <p className="text-[13px] text-[#A8A8BE] leading-[1.6] mb-5">
              Tell us what you are building and we will confirm honestly whether
              it fits our stack and timeline before you commit.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#D8B4FE] hover:text-white transition-colors group"
          >
            <span>Discuss Your Project</span>
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </Section>
  );
};

export default ServicesSection;
