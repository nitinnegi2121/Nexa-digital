"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Lightbulb,
  Trophy,
  Users,
} from "lucide-react";
import { Section } from "@/components/ui";

const values = [
  {
    icon: Trophy,
    title: "Craft",
    description:
      "Attention to layout clarity, responsive behavior, and maintainable code.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Direct communication and honest scope alignment from day one.",
  },
  {
    icon: Lightbulb,
    title: "Practical Engineering",
    description:
      "Using proven modern web tools suited to the problem, not buzzwords.",
  },
  {
    icon: Heart,
    title: "Accountability",
    description:
      "Shipping what is promised and clearly distinguishing live work from concepts.",
  },
];

const highlights = [
  "Focused digital development studio",
  "Direct builder communication",
  "Clean, maintainable TypeScript & Next.js code",
];

const AboutSection: React.FC = () => {
  return (
    <Section
      id="about"
      noPadding
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      background="elevated"
    >
      <div
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-[420px] h-[340px] rounded-full opacity-15 blur-[110px]"
        style={{ background: "radial-gradient(circle, #9333EA 0%, transparent 70%)" }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-pill mb-4">About Us</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.15] mb-4">
            A Focused{" "}
            <span className="gradient-text">Development Studio</span>
          </h2>
          <p className="text-[14.5px] text-[#A1A1B5] leading-[1.68] mb-5">
            NEXA DIGITAL is a focused digital development studio building
            business websites, landing pages, and custom web applications. We
            keep our scope intentionally tight so every project gets careful
            implementation, clear communication, and clean handoff.
          </p>
          <ul className="space-y-2.5 mb-6">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[14px] text-[#E4E4F0]"
              >
                <CheckCircle2
                  size={16}
                  className="text-[#A855F7] shrink-0 fill-[#A855F7]/20"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D8B4FE] hover:text-white transition-colors group"
          >
            More About the Studio
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Right Column - 2×2 Values Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="glass-card rounded-xl p-5 flex items-start gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/15 border border-[#A855F7]/30 flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#8B5CF6]/25">
                  <Icon
                    size={20}
                    className="text-[#C084FC]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-white mb-1">
                    {value.title}
                  </h3>
                  <p className="text-[12.5px] text-[#9E9EB5] leading-[1.55]">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;
