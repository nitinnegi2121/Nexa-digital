"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui";
import { PROJECTS } from "@/lib/constants";
import { PROJECT_PREVIEWS, VoxScriptPreview } from "@/components/work/ProjectPreviews";

const ProjectsSection: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);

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
          Live work alongside concept projects clearly labeled for transparency.
        </p>
      </motion.div>

      {/* 3-Column Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project, index) => {
          const Preview = PROJECT_PREVIEWS[project.id] || VoxScriptPreview;
          const isLive = project.status === "live";
          const href = project.caseStudyUrl || "/work";

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="glass-card rounded-xl overflow-hidden flex flex-col h-full group">
                {/* Mockup Preview Window */}
                <Link
                  href={href}
                  className="relative h-[185px] w-full overflow-hidden border-b border-white/[0.07] block"
                  aria-label={`View ${project.title} details`}
                >
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <Preview />
                  </div>
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold backdrop-blur-md border ${
                      isLive
                        ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
                        : "bg-[#070510]/75 text-[#E4E4F0] border-white/20"
                    }`}
                  >
                    {isLive ? "Live Project" : "Concept Project"}
                  </span>
                </Link>

                {/* Card Footer */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <Link href={href} className="hover:text-[#D8B4FE] transition-colors">
                      <h3 className="text-[16.5px] font-semibold text-white group-hover:text-[#D8B4FE] transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                        className="text-[#8E8EA6] hover:text-[#C084FC] transition-colors shrink-0 mt-1"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <p className="text-[13px] text-[#9E9EB5] leading-[1.55] mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.06] text-[#D4D4E4] border border-white/[0.09]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {isLive && project.caseStudyUrl ? (
                    <Link
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C084FC] hover:text-white transition-colors"
                    >
                      Read Case Study
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="text-[11.5px] text-[#8E8EA6]">
                      Fictional concept design
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* View All Link */}
      <div className="text-center mt-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D8B4FE] hover:text-white transition-colors group"
        >
          View Full Portfolio
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Section>
  );
};

export default ProjectsSection;
