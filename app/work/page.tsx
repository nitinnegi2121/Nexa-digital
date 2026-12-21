"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Filter, Github, Info } from "lucide-react";
import { Section } from "@/components/ui";
import { PROJECTS, VOXSCRIPT_CASE_STUDY } from "@/lib/constants";
import { PROJECT_PREVIEWS, VoxScriptPreview } from "@/components/work/ProjectPreviews";

export default function WorkPage() {
  const [selectedFilter, setSelectedFilter] = useState<"All" | "Live" | "Concept">("All");

  const filteredProjects = PROJECTS.filter((project) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Live") return project.status === "live";
    return project.status === "concept";
  });

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-20 pb-14 lg:pt-24 lg:pb-16" background="default">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-pill mb-5">Portfolio</div>
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold mb-5 text-white tracking-tight">
            Live Work &amp; <span className="gradient-text">Concept Projects</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1B5] leading-relaxed">
            Real deployed software is clearly separated from fictional concept
            designs so you always know what is live and built end to end.
          </p>
        </div>
      </Section>

      {/* Featured Live Case Study Spotlight */}
      <Section background="elevated">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Verified Live Project
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Featured Case Study: {VOXSCRIPT_CASE_STUDY.title}
            </h2>
          </div>
          <Link
            href="/work/voxscript-ai"
            className="btn-purple inline-flex items-center gap-2 h-10 px-5 rounded-lg text-[13.5px] font-semibold"
          >
            Open Full Case Study
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 h-[240px] sm:h-[290px] lg:h-auto border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <VoxScriptPreview />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <p className="text-[14.5px] text-[#CFCFE2] leading-relaxed mb-4">
                {VOXSCRIPT_CASE_STUDY.overview}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {VOXSCRIPT_CASE_STUDY.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium bg-white/[0.06] text-[#E4E4F0] border border-white/[0.1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={VOXSCRIPT_CASE_STUDY.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-purple inline-flex items-center gap-2 h-10 px-5 rounded-lg text-[13.5px] font-semibold"
              >
                Live Demo
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={VOXSCRIPT_CASE_STUDY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-white/20 bg-white/[0.04] text-white text-[13.5px] font-medium hover:bg-white/[0.09] transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                GitHub Source
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Filter & All Portfolio Items */}
      <Section background="default">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <div className="flex items-center gap-2 text-[#9E9EB5] text-sm mr-1">
            <Filter size={16} aria-hidden="true" />
            <span>Show:</span>
          </div>
          {(["All", "Live", "Concept"] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedFilter === filter
                  ? "btn-purple"
                  : "bg-white/[0.04] text-[#B8B8CC] hover:text-white hover:bg-white/[0.08] border border-white/[0.08]"
              }`}
              aria-pressed={selectedFilter === filter}
            >
              {filter === "All"
                ? "All Projects"
                : filter === "Live"
                ? "Live Projects"
                : "Concept Projects"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const Preview = PROJECT_PREVIEWS[project.id] || VoxScriptPreview;
            const isLive = project.status === "live";

            return (
              <div
                key={project.id}
                className="glass-card rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative h-[185px] border-b border-white/[0.08]">
                  <Preview />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border backdrop-blur-md ${
                      isLive
                        ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
                        : "bg-[#070510]/80 text-[#E4E4F0] border-white/20"
                    }`}
                  >
                    {isLive ? "Live Project" : "Concept Project"}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[17px] font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[13px] text-[#9E9EB5] leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[11px] bg-white/[0.06] text-[#D4D4E4] border border-white/[0.09]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isLive ? (
                    <div className="flex flex-wrap gap-2.5">
                      {project.caseStudyUrl && (
                        <Link
                          href={project.caseStudyUrl}
                          className="btn-purple inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[12.5px] font-semibold"
                        >
                          Case Study
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/20 text-[12.5px] text-white hover:bg-white/[0.07] transition-colors"
                        >
                          Live Demo
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="text-[12px] text-[#8E8EA6] italic">
                      Fictional concept design — not a live client deployment.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Transparency Note */}
      <Section background="elevated">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-xl p-6 border-[#A855F7]/25 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 border border-[#A855F7]/30 flex items-center justify-center shrink-0">
              <Info size={19} className="text-[#C084FC]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[16.5px] font-semibold text-white mb-1.5">
                Portfolio Transparency
              </h2>
              <p className="text-[13.5px] text-[#A1A1B5] leading-relaxed">
                VoxScript AI is a live deployed project with public source code.
                Items labeled &ldquo;Concept Project&rdquo; (StyleHub Concept,
                WellTrack Concept, and TaskFlow Concept) are fictional UI
                demonstrations created to show layout, responsiveness, and design
                craft—not live client engagements.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
