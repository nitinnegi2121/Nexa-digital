"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ExternalLink,
  Heart,
  Mic,
  Search,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import { Section } from "@/components/ui";
import { DEMO_PROJECTS } from "@/lib/constants";

const VoxScriptPreview: React.FC = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-[#2B145B] via-[#1B0C3C] to-[#0E0720] p-3.5 overflow-hidden select-none">
    {/* Ambient glow */}
    <div className="pointer-events-none absolute -top-8 -right-8 w-36 h-36 rounded-full bg-[#A855F7]/45 blur-2xl" />
    <div className="pointer-events-none absolute -bottom-10 -left-8 w-36 h-36 rounded-full bg-[#7C3AED]/40 blur-2xl" />

    {/* Browser Mockup Frame */}
    <div className="relative h-full w-full rounded-xl bg-[#0D0B18]/95 border border-white/15 shadow-2xl overflow-hidden flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#151126] border-b border-white/[0.08]">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
        </div>
        <div className="h-2.5 w-24 rounded-full bg-white/[0.07]" />
        <div className="w-3.5 h-3.5 rounded-full bg-[#8B5CF6]/40" />
      </div>

      {/* Body */}
      <div className="flex-1 grid grid-cols-12 min-h-0">
        {/* Sidebar */}
        <div className="col-span-4 border-r border-white/[0.07] bg-[#0B0914] p-2.5 space-y-2">
          <div className="flex items-center gap-1.5 text-[7px] font-semibold text-[#C4B5FD]">
            <Sparkles size={8} />
            <span>Dashboard</span>
          </div>
          {["Transcribe", "History", "Languages", "Settings"].map((label, i) => (
            <div
              key={label}
              className={`px-1.5 py-1 rounded text-[6.5px] ${
                i === 0
                  ? "bg-[#7C3AED]/30 text-white border border-[#A855F7]/30"
                  : "text-[#7E7E98]"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Main area */}
        <div className="col-span-8 p-3 flex flex-col justify-between relative">
          <div>
            <div className="text-[11px] font-bold text-white tracking-tight">
              VoxScript AI
            </div>
            <div className="text-[6.5px] text-[#B8A8E8] mt-0.5 leading-snug">
              Real-time Speech to Text
              <br />
              Transcription
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 mt-2">
            {/* Waveform */}
            <div className="flex items-center gap-[2px] h-7">
              {[25, 55, 85, 40, 95, 65, 35, 75, 50, 88, 30, 60].map((h, idx) => (
                <div
                  key={idx}
                  className="w-[2.5px] rounded-full bg-gradient-to-t from-[#7C3AED] to-[#C084FC]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            {/* Glowing Mic Ring */}
            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#A855F7]/30 to-[#6D28D9]/20 border border-[#C084FC]/50 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(168,85,247,0.55)]">
              <Mic size={16} className="text-[#E9D5FF]" />
            </div>
          </div>

          {/* Live caption bar */}
          <div className="mt-2 px-2 py-1 rounded bg-white/[0.05] border border-white/[0.08] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[6px] text-[#CFCFE2] truncate">
              Listening in English, Hindi, Spanish...
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const StyleHubPreview: React.FC = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-[#F3EFFE] via-[#E9E2FC] to-[#DDD2FA] pt-3 px-3 overflow-hidden select-none">
    {/* Browser Mockup Frame */}
    <div className="relative h-full w-full rounded-t-xl bg-white border border-purple-200/80 shadow-xl overflow-hidden flex flex-col">
      {/* Header Nav */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 bg-white">
        <span className="text-[9.5px] font-extrabold text-[#1E1633] tracking-tight">
          StyleHub
        </span>
        <div className="hidden sm:flex items-center gap-2 text-[6px] text-slate-500 font-medium">
          <span>Home</span>
          <span>Shop</span>
          <span>Collections</span>
          <span>About</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600">
          <Search size={8} />
          <ShoppingBag size={8} />
        </div>
      </div>

      {/* Hero Split */}
      <div className="flex-1 grid grid-cols-12 min-h-0 bg-gradient-to-br from-[#FAF8FF] via-[#F2ECFE] to-[#E6DAFB]">
        <div className="col-span-7 p-3.5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#6D28D9] text-[5.5px] font-semibold w-fit mb-1.5">
            NEW SEASON 2025
          </div>
          <div className="text-[11px] font-extrabold text-[#1E1633] leading-[1.15]">
            Modern Fashion
            <br />
            For Everyone
          </div>
          <div className="text-[6px] text-slate-500 mt-1.5 leading-relaxed max-w-[115px]">
            Minimal silhouettes curated for everyday confidence and comfort.
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <div className="px-2.5 py-1 rounded bg-[#6D28D9] text-white text-[6px] font-semibold shadow-sm">
              Shop Now
            </div>
            <div className="px-2 py-1 rounded border border-purple-300 text-[#6D28D9] text-[6px] font-semibold">
              Explore
            </div>
          </div>
        </div>

        {/* Stylized editorial lookbook silhouette card */}
        <div className="col-span-5 relative overflow-hidden flex items-end justify-center pr-1">
          <div className="absolute inset-2 rounded-xl bg-gradient-to-b from-[#DDD6FE] via-[#C4B5FD] to-[#8B5CF6]/70" />
          <svg
            viewBox="0 0 120 140"
            className="relative z-10 w-full h-[94%]"
            aria-hidden="true"
          >
            {/* Soft halo */}
            <circle cx="60" cy="48" r="34" fill="#EDE9FE" fillOpacity="0.65" />
            {/* Hair */}
            <path
              d="M36 52C36 28 84 28 84 52L86 78C76 74 44 74 34 78L36 52Z"
              fill="#231936"
            />
            {/* Neck & face */}
            <rect x="52" y="64" width="16" height="16" rx="6" fill="#E8BFA7" />
            <ellipse cx="60" cy="51" rx="16" ry="20" fill="#F1CBB3" />
            {/* Sunglasses */}
            <rect x="44" y="45" width="14" height="9" rx="3" fill="#130E1F" />
            <rect x="62" y="45" width="14" height="9" rx="3" fill="#130E1F" />
            <rect x="57" y="47" width="6" height="2" fill="#130E1F" />
            {/* Subtle smile */}
            <path d="M55 61Q60 65 65 61" stroke="#B67B67" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            {/* Lavender Hoodie */}
            <path
              d="M22 140L29 94C32 82 44 76 60 76C76 76 88 82 91 94L98 140H22Z"
              fill="#9F7AEA"
            />
            <path
              d="M44 78Q60 94 76 78L78 88Q60 100 42 88L44 78Z"
              fill="#805AD5"
            />
            {/* Hoodie drawstrings */}
            <line x1="54" y1="90" x2="54" y2="112" stroke="#F3EFFE" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="66" y1="90" x2="66" y2="112" stroke="#F3EFFE" strokeWidth="1.6" strokeLinecap="round" />
            {/* Shoulder fold shading */}
            <path d="M35 102L42 140" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M85 102L78 140" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

const WellTrackPreview: React.FC = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-[#F4F0FF] via-[#E9E1FD] to-[#DCD0FA] pt-3 px-3 overflow-hidden select-none">
    {/* Browser Mockup Frame */}
    <div className="relative h-full w-full rounded-t-xl bg-white border border-purple-200/80 shadow-xl overflow-hidden flex flex-col">
      {/* Header Nav */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 bg-white">
        <span className="text-[9.5px] font-extrabold text-[#1E1633] tracking-tight">
          WellTrack
        </span>
        <div className="hidden sm:flex items-center gap-2 text-[6px] text-slate-500 font-medium">
          <span>Home</span>
          <span>Habits</span>
          <span>Insights</span>
          <span>About</span>
        </div>
        <div className="w-4 h-4 rounded-full bg-purple-100 flex items-center justify-center text-[#7C3AED]">
          <User size={8} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 grid grid-cols-12 min-h-0 bg-gradient-to-br from-[#FAF9FF] to-[#EFE9FE] relative overflow-hidden">
        {/* Background Soft Area Wave */}
        <svg
          viewBox="0 0 240 80"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-14 opacity-70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 55 Q 35 28, 70 46 T 145 36 T 240 24 L 240 80 L 0 80 Z"
            fill="#C4B5FD"
            fillOpacity="0.45"
          />
          <path
            d="M0 55 Q 35 28, 70 46 T 145 36 T 240 24"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2"
          />
        </svg>

        {/* Left headline */}
        <div className="col-span-7 p-3.5 relative z-10 flex flex-col justify-center">
          <div className="text-[10.5px] font-extrabold text-[#1E1633] leading-[1.18]">
            Track Your Health
            <br />
            &amp; Build Better Habits
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-white shadow-sm border border-purple-100 text-[5.5px] font-semibold text-[#5B21B6]">
              <Heart size={7} className="text-[#9333EA]" />
              72 bpm
            </div>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-white shadow-sm border border-purple-100 text-[5.5px] font-semibold text-[#5B21B6]">
              <Activity size={7} className="text-emerald-500" />
              Active
            </div>
          </div>
        </div>

        {/* Right Phone Mockup */}
        <div className="col-span-5 relative z-10 flex items-end justify-center pr-2 pt-2">
          <div className="w-[78px] h-[112px] rounded-t-[16px] bg-white border-[2.5px] border-[#1E1633] border-b-0 shadow-lg p-2 flex flex-col items-center">
            <div className="w-7 h-1 rounded-full bg-[#1E1633]/80 mb-2" />
            {/* Ring progress */}
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg viewBox="0 0 60 60" className="w-full h-full -rotate-90">
                <circle
                  cx="30"
                  cy="30"
                  r="23"
                  fill="none"
                  stroke="#EDE9FE"
                  strokeWidth="6"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="23"
                  fill="none"
                  stroke="url(#wellRing)"
                  strokeWidth="6"
                  strokeDasharray="144"
                  strokeDashoffset="34"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="wellRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="text-[9.5px] font-extrabold text-[#1E1633]">
                  7,420
                </span>
                <span className="text-[5.5px] text-slate-500 mt-0.5">steps</span>
              </div>
            </div>
            {/* Mini stat bars */}
            <div className="w-full flex items-end justify-between gap-1 mt-2 h-4 px-1">
              {[45, 70, 55, 90, 65, 85].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[1px] bg-[#A855F7]/75"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const previewComponents: Record<string, React.FC> = {
  "voxscript-ai": VoxScriptPreview,
  "stylehub-concept": StyleHubPreview,
  "welltrack-concept": WellTrackPreview,
};

const ProjectsSection: React.FC = () => {
  const featuredProjects = DEMO_PROJECTS.slice(0, 3);

  return (
    <Section
      id="work"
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
        <div className="section-pill mb-4">Our Portfolio</div>
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight mb-2.5">
          Featured <span className="gradient-text">Work</span>
        </h2>
        <p className="text-[15px] text-[#A1A1B5]">
          Explore our portfolio of successful projects and digital solutions.
        </p>
      </motion.div>

      {/* 3-Column Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project, index) => {
          const Preview = previewComponents[project.id] || VoxScriptPreview;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Link
                href="/work"
                className="glass-card rounded-xl overflow-hidden flex flex-col h-full group"
              >
                {/* Mockup Preview Window */}
                <div className="relative h-[185px] w-full overflow-hidden border-b border-white/[0.07]">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <Preview />
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-[16.5px] font-semibold text-white group-hover:text-[#D8B4FE] transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink
                      size={15}
                      className="text-[#8E8EA6] group-hover:text-[#C084FC] transition-colors shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[13px] text-[#9E9EB5] leading-[1.55] mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.06] text-[#D4D4E4] border border-white/[0.09]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default ProjectsSection;
