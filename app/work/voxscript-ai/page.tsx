import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
} from "lucide-react";
import { Section } from "@/components/ui";
import { VOXSCRIPT_CASE_STUDY } from "@/lib/constants";
import {
  VoxScriptPreview,
  VoxScriptHistoryPreview,
} from "@/components/work/ProjectPreviews";

export const metadata: Metadata = {
  title: "VoxScript AI Case Study",
  description:
    "Case study for VoxScript AI — a live full-stack speech-to-text transcription web application built with Next.js, FastAPI, MongoDB, Whisper, JWT, and WebSockets.",
  alternates: { canonical: "/work/voxscript-ai" },
  openGraph: {
    title: "VoxScript AI Case Study | NEXA DIGITAL",
    description:
      "Full-stack real-time speech-to-text transcription platform built with Next.js, FastAPI, MongoDB, Whisper, JWT, and WebSockets.",
    url: "/work/voxscript-ai",
  },
};

export default function VoxScriptCaseStudyPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-16 pb-12 lg:pt-20 lg:pb-16" background="default">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[13.5px] text-[#A1A1B5] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live Project
            </span>
            <span className="section-pill">Case Study</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            {VOXSCRIPT_CASE_STUDY.title}
          </h1>
          <p className="text-lg text-[#B8B8CC] leading-relaxed mb-7">
            {VOXSCRIPT_CASE_STUDY.tagline}.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={VOXSCRIPT_CASE_STUDY.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-purple inline-flex items-center gap-2 h-11 px-6 rounded-lg text-[14px] font-semibold"
            >
              Visit Live Demo
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={VOXSCRIPT_CASE_STUDY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-lg border border-white/20 bg-white/[0.04] text-white text-[14px] font-medium hover:bg-white/[0.09] transition-colors"
            >
              <Github size={16} aria-hidden="true" />
              View GitHub Repository
            </a>
          </div>
        </div>
      </Section>

      {/* Screenshots / Interface Preview Gallery */}
      <Section background="elevated">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Interface Previews
          </h2>
          <p className="text-[13.5px] text-[#9E9EB5]">
            Illustrative interface mockups representing the core transcription
            workspace and saved history views. Open the live demo above to
            explore the deployed app directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <figure className="glass-card rounded-2xl overflow-hidden">
            <div className="h-[260px] sm:h-[300px] border-b border-white/[0.08]">
              <VoxScriptPreview />
            </div>
            <figcaption className="px-5 py-3 text-[12.5px] text-[#A1A1B5]">
              Transcription workspace preview (Whisper + WebSocket streaming)
            </figcaption>
          </figure>
          <figure className="glass-card rounded-2xl overflow-hidden">
            <div className="h-[260px] sm:h-[300px] border-b border-white/[0.08]">
              <VoxScriptHistoryPreview />
            </div>
            <figcaption className="px-5 py-3 text-[12.5px] text-[#A1A1B5]">
              Saved transcript history view preview (MongoDB + JWT auth)
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Overview, Challenge & Solution */}
      <Section background="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Project Overview
              </h2>
              <p className="text-[15px] text-[#B8B8CC] leading-relaxed">
                {VOXSCRIPT_CASE_STUDY.overview}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">The Problem</h2>
              <p className="text-[15px] text-[#A1A1B5] leading-relaxed">
                {VOXSCRIPT_CASE_STUDY.challenge}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Technical Approach
              </h2>
              <p className="text-[15px] text-[#A1A1B5] leading-relaxed">
                {VOXSCRIPT_CASE_STUDY.solution}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
              <ul className="space-y-3">
                {VOXSCRIPT_CASE_STUDY.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-[#A855F7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[14.5px] text-[#D4D4E4]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Stack */}
          <aside className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-6 sm:p-7 sticky top-24 space-y-6">
              <div className="flex items-center gap-2.5 text-white font-semibold text-lg">
                <Layers size={20} className="text-[#C084FC]" aria-hidden="true" />
                <h2>Technology Stack</h2>
              </div>

              <div className="space-y-5">
                {VOXSCRIPT_CASE_STUDY.stackGroups.map((group) => (
                  <div key={group.category}>
                    <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#9E9EB5] mb-2.5">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-full text-[12.5px] font-medium bg-white/[0.06] text-white border border-white/[0.1]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-white/[0.08] space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#9E9EB5]">Status</span>
                  <span className="text-emerald-300 font-medium">Deployed &amp; Live</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9E9EB5]">Live URL</span>
                  <a
                    href={VOXSCRIPT_CASE_STUDY.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C084FC] hover:underline truncate"
                  >
                    voxscript-ai-sandy.vercel.app
                  </a>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9E9EB5]">Repository</span>
                  <a
                    href={VOXSCRIPT_CASE_STUDY.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C084FC] hover:underline truncate"
                  >
                    nitinnegi2121/voxscript-ai
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Bottom CTA */}
      <Section background="elevated">
        <div
          className="rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{
            background:
              "linear-gradient(100deg, #5B21B6 0%, #7C3AED 48%, #9333EA 100%)",
          }}
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Need a Custom Web Application?
            </h2>
            <p className="text-[14.5px] text-white/90 max-w-xl">
              If you are planning a full-stack app, API integration, or AI-backed
              workflow, let&apos;s discuss your scope honestly.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-white text-[#4C1D95] text-[14px] font-semibold shrink-0 hover:bg-purple-50 transition-colors"
          >
            Start a Project
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
