"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Code2,
  Filter,
  Layers,
  Monitor,
  Play,
  RotateCw,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Section } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

const chartBars = [
  { day: "Mon", height: 42 },
  { day: "Tue", height: 64 },
  { day: "Wed", height: 78 },
  { day: "Thu", height: 62 },
  { day: "Fri", height: 82 },
  { day: "Sat", height: 56 },
  { day: "Sun", height: 96 },
];

const featureHighlights = [
  {
    icon: Code2,
    title: "Business Websites",
    subtitle: "Clear, fast & SEO-ready",
  },
  {
    icon: Monitor,
    title: "Responsive Landing Pages",
    subtitle: "Built for mobile & desktop",
  },
  {
    icon: Layers,
    title: "Custom Web Apps",
    subtitle: "Next.js, FastAPI & MongoDB",
  },
  {
    icon: Zap,
    title: "API & Maintenance",
    subtitle: "Integrations & ongoing care",
  },
];

const HeroSection: React.FC = () => {
  return (
    <Section
      noPadding
      className="relative overflow-hidden pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-12"
      background="default"
    >
      {/* Atmospheric ambient purple glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[560px] h-[560px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute top-10 -right-24 w-[620px] h-[620px] rounded-full opacity-35 blur-[140px]"
        style={{ background: "radial-gradient(circle, #9333EA 0%, transparent 68%)" }}
      />

      <div className="relative z-10">
        {/* Main 2-column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* Welcome Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] mb-6">
              <Sparkles size={13} className="text-[#C084FC]" aria-hidden="true" />
              <span className="text-[12.5px] font-medium text-[#E4E4F0]">
                Welcome to {COMPANY_INFO.name}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-bold text-white tracking-[-0.03em] leading-[1.07] mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.85rem)" }}
            >
              Digital Experiences
              <br />
              That Drive{" "}
              <span className="gradient-text">Growth</span>
            </h1>

            {/* Description */}
            <p className="text-[15.5px] sm:text-[16.5px] text-[#A8A8BE] leading-[1.65] max-w-[500px] mb-8">
              A focused digital development studio building business websites,
              conversion-ready landing pages, and custom full-stack web
              applications with clean, maintainable code.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-purple inline-flex items-center justify-center gap-2.5 h-[48px] px-7 rounded-lg text-[14.5px] font-semibold group"
              >
                Start Your Project
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2.5 h-[48px] px-6 rounded-lg bg-white/[0.03] border border-white/25 text-white text-[14.5px] font-medium hover:bg-white/[0.08] hover:border-[#A855F7]/60 transition-all duration-200"
              >
                <span className="w-5 h-5 rounded-full border border-white/60 flex items-center justify-center">
                  <Play size={10} className="fill-white text-white ml-0.5" />
                </span>
                View Our Work
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Glowing Analytics Overview Mockup */}
          <motion.div
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            {/* Organic glowing purple ribbon / aura behind card */}
            <svg
              viewBox="0 0 560 400"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-10 w-[118%] h-[125%] opacity-90"
            >
              <defs>
                <linearGradient id="blobGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.1" />
                </linearGradient>
                <filter id="blobBlur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="24" />
                </filter>
              </defs>
              <path
                d="M110 70C170 20 390 15 470 95C540 165 520 295 430 330C330 368 180 370 90 320C20 280 30 135 110 70Z"
                fill="url(#blobGrad)"
                filter="url(#blobBlur)"
              />
              {/* Crisp curved purple swoosh on left & right edge like reference */}
              <path
                d="M25 265C20 215 65 185 115 215L90 325C55 315 28 295 25 265Z"
                fill="#8B5CF6"
                fillOpacity="0.55"
              />
              <path
                d="M460 110C510 135 535 190 505 245L455 215L460 110Z"
                fill="#A855F7"
                fillOpacity="0.35"
                filter="url(#blobBlur)"
              />
            </svg>

            {/* Browser Dashboard Card */}
            <motion.div
              className="relative w-full max-w-[540px] rounded-2xl bg-[#100D1C]/95 border border-white/[0.14] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85),0_0_50px_-15px_rgba(147,51,234,0.45)] overflow-hidden backdrop-blur-xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Subtle top highlight */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

              {/* Browser Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#141024]/90">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-[#8F8FA8]">
                    <ArrowLeft size={13} />
                    <RotateCw size={12} />
                  </div>
                  <span className="text-[13px] font-semibold text-white">
                    Analytics Overview
                  </span>
                  <span className="text-[9.5px] font-medium px-1.5 py-0.5 rounded bg-white/[0.06] text-[#9E9EB5] border border-white/[0.08]">
                    UI Preview
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.1] text-[11px] text-[#CFCFE2]">
                  <span>Last 7 Days</span>
                  <ChevronDown size={12} />
                </div>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-5 space-y-4">
                {/* 3 KPI Cards */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {/* Revenue */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-emerald-500/90 flex items-center justify-center shrink-0">
                        <TrendingUp size={13} className="text-white" />
                      </div>
                      <span className="text-[11px] text-[#A8A8BE] truncate">Revenue</span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="text-[13px] sm:text-[14.5px] font-bold text-white tracking-tight">
                        ₹4,28,000
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400">
                        +12.5%
                      </span>
                    </div>
                  </div>

                  {/* Visitors */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#A855F7] to-[#7C3AED] flex items-center justify-center shrink-0">
                        <Users size={13} className="text-white" />
                      </div>
                      <span className="text-[11px] text-[#A8A8BE] truncate">Visitors</span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="text-[13px] sm:text-[14.5px] font-bold text-white tracking-tight">
                        12,840
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400">
                        +18.2%
                      </span>
                    </div>
                  </div>

                  {/* Conversions */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
                        <Filter size={12} className="text-white" />
                      </div>
                      <span className="text-[11px] text-[#A8A8BE] truncate">Conversions</span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="text-[13px] sm:text-[14.5px] font-bold text-white tracking-tight">
                        3.6%
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400">
                        +0.8%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Weekly Activity Bar Chart */}
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5 sm:p-4">
                  <div className="text-[12.5px] font-semibold text-white mb-3">
                    Weekly Activity
                  </div>
                  <div className="flex gap-2.5">
                    {/* Y-axis */}
                    <div className="flex flex-col justify-between text-[9.5px] text-[#7D7D96] pb-5 pr-1 select-none">
                      <span>8k</span>
                      <span>6k</span>
                      <span>4k</span>
                      <span>2k</span>
                      <span>0</span>
                    </div>

                    {/* Chart Grid + Bars */}
                    <div className="flex-1 flex flex-col">
                      <div className="relative h-[112px] flex items-end justify-between gap-2 sm:gap-3 border-b border-white/[0.08] pb-0">
                        {/* Horizontal grid lines */}
                        {[0, 25, 50, 75].map((pct) => (
                          <div
                            key={pct}
                            className="pointer-events-none absolute inset-x-0 border-t border-white/[0.05]"
                            style={{ top: `${pct}%` }}
                          />
                        ))}
                        {chartBars.map((bar, i) => (
                          <div key={bar.day} className="relative z-10 flex-1 h-full flex items-end">
                            <motion.div
                              className="w-full rounded-t-[4px] bg-gradient-to-t from-[#6D28D9] via-[#9333EA] to-[#C084FC] shadow-[0_0_16px_-2px_rgba(168,85,247,0.45)]"
                              initial={{ height: 0 }}
                              animate={{ height: `${bar.height}%` }}
                              transition={{
                                duration: 0.75,
                                delay: 0.35 + i * 0.06,
                                ease: "easeOut",
                              }}
                            />
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between gap-2 sm:gap-3 mt-2">
                        {chartBars.map((bar) => (
                          <span
                            key={bar.day}
                            className="flex-1 text-center text-[9.5px] text-[#9A9AB2]"
                          >
                            {bar.day}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Feature Strip */}
        <motion.div
          className="mt-14 lg:mt-16 pt-6 border-t border-white/[0.08]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {featureHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-3.5 ${
                    idx !== 0 ? "lg:pl-7 lg:border-l lg:border-white/[0.1]" : ""
                  } ${idx !== featureHighlights.length - 1 ? "lg:pr-6" : ""}`}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.7}
                    className="text-[#A855F7] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13.5px] font-semibold text-white leading-tight">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#8E8EA6] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default HeroSection;
