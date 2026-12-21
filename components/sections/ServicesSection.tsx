"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Code2, 
  Palette, 
  Smartphone, 
  Target, 
  ShoppingCart, 
  Cloud,
  ArrowRight,
  LucideIcon
} from "lucide-react";
import { Section } from "@/components/ui";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Palette,
  Smartphone,
  Target,
  ShoppingCart,
  Cloud,
};

/**
 * Beautiful Services Section
 * Stunning cards with glassmorphism and gradients
 */
const ServicesSection: React.FC = () => {
  return (
    <Section background="elevated" className="py-28">
      {/* Header - Beautiful Typography */}
      <motion.div 
        className="text-center mb-16 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl sm:text-6xl font-bold mb-5 leading-[1.1]">
          Our <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#7C3AED] bg-clip-text text-transparent">Services</span>
        </h2>
        <p className="text-[19px] text-[var(--foreground-muted)] leading-[1.7]">
          Digital solutions designed to move your business forward.
        </p>
      </motion.div>

      {/* Services Grid - Stunning Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => {
          const Icon = iconMap[service.icon];
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="group h-full p-7 rounded-2xl bg-gradient-to-br from-[var(--surface)] to-[var(--surface-elevated)] border border-white/5 hover:border-[#8B5CF6]/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 relative overflow-hidden">
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon with beautiful gradient */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A78BFA] via-[#8B5CF6] to-[#7C3AED] flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                      {Icon && <Icon size={28} className="text-white" strokeWidth={2} />}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-[22px] font-bold text-white mb-3 group-hover:text-[#A78BFA] transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[var(--foreground-muted)] mb-6 text-[15px] leading-[1.7]">
                    {service.description}
                  </p>

                  {/* Features with beautiful bullets */}
                  <ul className="space-y-3">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li 
                        key={idx}
                        className="text-[14px] text-[var(--foreground-muted)] flex items-start gap-3 group/item"
                      >
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] group-hover/item:scale-150 transition-transform duration-300" />
                        <span className="group-hover/item:text-white transition-colors duration-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Beautiful CTA Button */}
      <motion.div 
        className="text-center mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Link 
          href="/services"
          className="group inline-flex items-center justify-center h-14 px-8 rounded-full bg-white/5 backdrop-blur-sm border-2 border-white/10 text-white text-[15px] font-bold hover:bg-white/10 hover:border-[#8B5CF6]/50 hover:scale-105 transition-all duration-300 ease-out"
        >
          View All Services
          <ArrowRight 
            size={20} 
            className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" 
          />
        </Link>
      </motion.div>
    </Section>
  );
};

export default ServicesSection;
