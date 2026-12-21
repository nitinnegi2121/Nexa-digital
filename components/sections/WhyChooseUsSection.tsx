"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui";
import { WHY_CHOOSE_US } from "@/lib/constants";

const WhyChooseUsSection: React.FC = () => {
  return (
    <Section background="gradient">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Why Choose <span className="gradient-text">NEXA DIGITAL</span>
        </h2>
        <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
          We combine expertise, innovation, and dedication to deliver exceptional results
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {WHY_CHOOSE_US.map((item, index) => (
          <motion.div
            key={index}
            className="flex gap-4 p-6 rounded-xl bg-[var(--surface)]/50 border border-[var(--border)] hover:border-[var(--accent-purple)]/50 transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center">
                <CheckCircle2 size={24} className="text-white" aria-hidden="true" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                {item.title}
              </h3>
              <p className="text-[var(--foreground-muted)]">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Key Highlights */}
      <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {[
          { label: "Modern Stack", value: "Latest" },
          { label: "Clean Code", value: "Quality" },
          { label: "Responsive", value: "Mobile First" },
          { label: "Support", value: "Ongoing" },
        ].map((metric, index) => (
          <div key={index} className="text-center">
            <div className="text-xl lg:text-2xl font-bold text-[var(--accent-purple)] mb-1">
              {metric.value}
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default WhyChooseUsSection;
