"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Handshake,
  LucideIcon,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Section } from "@/components/ui";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Zap,
  ShieldCheck,
  Handshake,
};

const WhyChooseUsSection: React.FC = () => {
  return (
    <Section
      noPadding
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      background="default"
    >
      {/* Header */}
      <motion.div
        className="text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="section-pill mb-4">Why Work With Us</div>
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight mb-2.5">
          Why Choose <span className="gradient-text">NEXA DIGITAL</span>
        </h2>
        <p className="text-[15px] text-[#A1A1B5]">
          A practical development partner focused on clarity, quality, and honest execution.
        </p>
      </motion.div>

      {/* 4-Column Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WHY_CHOOSE_US.map((item, index) => {
          const Icon = iconMap[item.icon || "Users"] || Users;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="glass-card rounded-xl p-6 group"
            >
              <div className="mb-4 text-[#C084FC] group-hover:scale-105 transition-transform origin-left inline-block">
                <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="text-[17px] font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-[13px] text-[#9E9EB5] leading-[1.6]">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default WhyChooseUsSection;
