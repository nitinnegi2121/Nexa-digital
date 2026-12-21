"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Section, Card, Button } from "@/components/ui";
import { DEMO_PROJECTS } from "@/lib/constants";

const ProjectsSection: React.FC = () => {
  const featuredProjects = DEMO_PROJECTS.slice(0, 3);

  return (
    <Section background="default">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Featured <span className="gradient-text">Work</span>
        </h2>
        <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
          Explore our portfolio of successful projects and digital solutions
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
          <Card hover className="flex flex-col overflow-hidden p-0">
            {/* Project Image Placeholder */}
            <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-purple-700/20 flex items-center justify-center">
              <ExternalLink size={48} className="text-[var(--accent-purple)]/50" aria-hidden="true" />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Project Info */}
            <div className="p-6 flex flex-col flex-1">
              <div className="mb-3">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent-purple)]/10 text-[var(--accent-purple)] border border-[var(--accent-purple)]/20">
                  {project.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                {project.title}
              </h3>
              <p className="text-[var(--foreground-muted)] mb-4 flex-1 text-sm">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded text-xs bg-[var(--surface-elevated)] text-[var(--foreground-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Card>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/work">
          <Button variant="primary" size="lg">
            View All Projects
          </Button>
        </Link>
      </div>
    </Section>
  );
};

export default ProjectsSection;
