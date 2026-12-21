"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, Zap, Users, Activity, BarChart3 } from "lucide-react";
import { Section } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

/**
 * Premium Hero Section
 * Refined 52/48 two-column layout with enhanced dashboard
 * Professional typography and spacing
 */
const HeroSection: React.FC = () => {
  return (
    <Section className="relative overflow-hidden" background="default">
      {/* Subtle background effects */}
      <div className="absolute inset-0 radial-gradient-purple pointer-events-none opacity-25" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--accent-primary)]/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Hero Content with refined spacing */}
      <div className="relative z-10 pt-16 sm:pt-20 lg:pt-16 pb-12 sm:pb-14 lg:pb-14">
        {/* Balanced Grid: 52% / 48% */}
        <div className="grid grid-cols-1 lg:grid-cols-[52%_48%] gap-12 lg:gap-14 items-center">
          
          {/* Left Column - Content (52%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Refined Welcome Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--accent-primary)]/15 mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <Sparkles size={13} className="text-[var(--accent-primary)]" />
              <span className="text-[13px] font-medium text-[var(--foreground-muted)]">
                Welcome to {COMPANY_INFO.name}
              </span>
            </motion.div>

            {/* Two-Line Headline - 64-68px Desktop */}
            <h1 
              className="font-bold mb-6 tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                lineHeight: '1.1',
                letterSpacing: '-0.02em'
              }}
            >
              <span className="block text-[var(--foreground)]">
                Digital Experiences
              </span>
              <span className="block text-[var(--foreground)]">
                That Drive <span className="gradient-text">Growth</span>
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-[18px] text-[var(--foreground-muted)] mb-8 leading-[1.6] max-w-[590px]">
              We create innovative digital solutions that transform businesses. 
              From web development to strategic design, we bring your vision to life 
              with precision and creativity.
            </p>

            {/* CTA Buttons - Beautiful Modern Design */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center h-[54px] px-8 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] text-white text-[15px] font-bold shadow-xl shadow-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-100 transition-all duration-300 ease-out group w-full sm:w-auto"
              >
                Start Your Project
                <ArrowRight 
                  size={20} 
                  className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" 
                />
              </Link>
              <Link 
                href="/work"
                className="inline-flex items-center justify-center h-[54px] px-8 rounded-full bg-white/5 backdrop-blur-sm border-2 border-white/10 text-white text-[15px] font-bold hover:bg-white/10 hover:border-[#8B5CF6]/50 hover:scale-[1.02] active:scale-100 transition-all duration-300 ease-out w-full sm:w-auto"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Enhanced Dashboard (48%) */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Soft purple ambient glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/12 via-transparent to-transparent rounded-2xl blur-3xl" />
            
            {/* Single Coherent Dashboard */}
            <motion.div
              className="relative rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden shadow-2xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Browser-style Top Bar */}
              <div className="h-10 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center px-4 gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/70" />
                </div>
                <div className="flex-1 text-sm font-medium text-[var(--foreground)]">
                  Analytics Overview
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-5 space-y-4 bg-[var(--background)]">
                
                {/* Dashboard Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-24 bg-[var(--accent-primary)]/25 rounded" />
                      <div className="px-2 py-0.5 rounded-full bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/20">
                        <div className="h-1.5 w-8 bg-[var(--accent-primary)]/40 rounded" />
                      </div>
                    </div>
                    <div className="h-2 w-32 bg-[var(--border)] rounded" />
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-primary-dark)] flex items-center justify-center">
                    <Activity size={14} className="text-white" />
                  </div>
                </div>

                {/* Three Distinct Metric Cards */}
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { icon: TrendingUp, color: 'from-emerald-500 to-green-600', label: 'Revenue', value: '$24.5k', trend: '+12%' },
                    { icon: Users, color: 'from-blue-500 to-cyan-600', label: 'Visitors', value: '8,429', trend: '+18%' },
                    { icon: Zap, color: 'from-[var(--accent-primary)] to-[var(--accent-primary-dark)]', label: 'Conversions', value: '234', trend: '+8%' }
                  ].map((item, i) => (
                    <div 
                      key={i} 
                      className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-2.5`}>
                        <item.icon size={14} className="text-white" />
                      </div>
                      <div className="text-[10px] font-medium text-[var(--foreground-muted)] mb-1">
                        {item.label}
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        <div className="text-sm font-bold text-[var(--foreground)]">
                          {item.value}
                        </div>
                        <div className="text-[9px] font-semibold text-emerald-500">
                          {item.trend}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Analytics Chart with realistic header */}
                <div className="bg-[var(--surface)] rounded-lg p-3.5 border border-[var(--border)]">
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-2">
                      <BarChart3 size={13} className="text-[var(--accent-primary)]" />
                      <div className="text-xs font-semibold text-[var(--foreground)]">Weekly Activity</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-10 bg-[var(--accent-primary)]/30 rounded-full" />
                      <div className="h-2 w-8 bg-[var(--border)] rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-1 h-28">
                    {[42, 68, 48, 82, 58, 94, 72, 65, 88].map((height, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-[var(--accent-primary)] to-[var(--accent-primary-light)] rounded-t-[2px]"
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.6 + i * 0.08, 
                          ease: "easeOut" 
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2.5 px-0.5">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T'].map((day, i) => (
                      <div key={i} className="text-[9px] text-[var(--foreground-muted)]/50 font-medium">
                        {day}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activity Indicators Row */}
                <div className="flex items-center gap-2 pt-0.5">
                  <div className="flex-1 h-7 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center px-2.5 gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--success)] animate-pulse" />
                    <div className="text-[10px] font-medium text-[var(--foreground-muted)]">Live</div>
                  </div>
                  <div className="flex-1 h-7 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center px-2.5 gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                    <div className="text-[10px] font-medium text-[var(--foreground-muted)]">Active</div>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>

          {/* Mobile Visual */}
          <motion.div
            className="lg:hidden relative w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
              <div className="h-8 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center px-3">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[var(--error)]/70" />
                  <div className="w-2 h-2 rounded-full bg-[var(--warning)]/70" />
                  <div className="w-2 h-2 rounded-full bg-[var(--success)]/70" />
                </div>
              </div>
              <div className="p-4 space-y-4 bg-[var(--background)]">
                <div className="grid grid-cols-3 gap-2.5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 rounded-lg bg-[var(--surface)] border border-[var(--border)] p-2">
                      <div className="w-6 h-6 rounded bg-[var(--accent-primary)]/20 mb-1.5" />
                      <div className="h-1.5 bg-[var(--border)] rounded w-8" />
                    </div>
                  ))}
                </div>
                <div className="h-32 rounded-lg bg-[var(--surface)] border border-[var(--border)] p-3">
                  <div className="flex items-end gap-1 h-20">
                    {[50, 70, 55, 85, 65, 90].map((height, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-[var(--accent-primary)] to-[var(--accent-primary-light)] rounded-t-sm"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Feature Highlights Strip - Properly Spaced */}
        <motion.div
          className="mt-16 sm:mt-20 lg:mt-20 pt-6 border-t border-[var(--border)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 py-5">
            {[
              "Modern Web Development",
              "Responsive Design",
              "Full-Stack Solutions",
              "Performance Focused"
            ].map((feature, index) => (
              <div key={index} className="text-center lg:text-left">
                <p className="text-[14px] font-medium text-[var(--foreground)]">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default HeroSection;
