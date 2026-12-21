"use client";

import React, { useState } from "react";
import { ExternalLink, Filter } from "lucide-react";
import { Card, Section, Button } from "@/components/ui";
import { DEMO_PROJECTS } from "@/lib/constants";

// Note: Metadata must be in a separate server component or layout when using 'use client'

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(DEMO_PROJECTS.map(p => p.category)))];

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === "All" 
    ? DEMO_PROJECTS 
    : DEMO_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-32 pb-20 lg:pt-40 lg:pb-32" background="default">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--foreground-muted)]">
            Explore our collection of successful projects and digital solutions. 
            All projects shown are concept designs created for portfolio demonstration purposes.
          </p>
        </div>
      </Section>

      {/* Filter & Projects */}
      <Section background="elevated">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <div className="flex items-center gap-2 text-[var(--foreground-muted)] text-sm mr-2">
            <Filter size={18} aria-hidden="true" />
            <span>Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] text-white shadow-lg shadow-purple-500/20"
                  : "bg-[var(--surface)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-elevated)] border border-[var(--border)]"
              }`}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} hover className="flex flex-col overflow-hidden p-0 group">
              {/* Project Image Placeholder */}
              <div className="relative h-56 bg-gradient-to-br from-purple-500/20 to-purple-700/20 flex items-center justify-center overflow-hidden">
                <ExternalLink 
                  size={48} 
                  className="text-[var(--accent-purple)]/50 group-hover:scale-110 transition-transform duration-300" 
                  aria-hidden="true" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent-purple)] text-white shadow-lg">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent-purple)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[var(--foreground-muted)] mb-4 flex-1 text-sm line-clamp-3">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 rounded text-xs bg-[var(--surface-elevated)] text-[var(--foreground-muted)] border border-[var(--border)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Button */}
                <Button 
                  variant="outline" 
                  className="w-full group-hover:border-[var(--accent-purple)] group-hover:text-[var(--accent-purple)]"
                  size="sm"
                >
                  View Details
                  <ExternalLink size={14} className="ml-2" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-[var(--foreground-muted)]">
              No projects found in this category.
            </p>
          </div>
        )}
      </Section>

      {/* Project Stats */}
      <Section background="default">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "200+", label: "Projects Completed" },
            { value: "150+", label: "Happy Clients" },
            { value: "15+", label: "Industries Served" },
            { value: "98%", label: "Client Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--foreground-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Process Overview */}
      <Section background="elevated">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How We Bring Projects to <span className="gradient-text">Life</span>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)]">
              Our proven methodology ensures consistent, high-quality results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Research & Planning",
                description: "We start with thorough research, competitive analysis, and strategic planning to ensure project success.",
              },
              {
                title: "Design & Prototyping",
                description: "Our designers create detailed mockups and interactive prototypes for client approval before development.",
              },
              {
                title: "Agile Development",
                description: "We use agile methodology with regular sprints, allowing for flexibility and continuous client feedback.",
              },
              {
                title: "Quality Assurance",
                description: "Comprehensive testing across devices, browsers, and scenarios ensures flawless functionality.",
              },
            ].map((step, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--foreground-muted)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Disclaimer */}
      <Section background="default">
        <div className="max-w-3xl mx-auto">
          <Card className="p-6 bg-[var(--surface-elevated)] border-[var(--accent-purple)]/20">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-purple)]/10 flex items-center justify-center flex-shrink-0">
                <ExternalLink size={20} className="text-[var(--accent-purple)]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                  Portfolio Notice
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                  All projects displayed on this page are concept designs and demonstrations 
                  created for portfolio purposes. They showcase our design capabilities, 
                  technical expertise, and approach to solving various business challenges. 
                  For information about our actual client work and case studies, please{" "}
                  <a href="/contact" className="text-[var(--accent-purple)] hover:underline">
                    contact us
                  </a>.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section background="elevated">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] mb-8">
            Let's create something amazing together. Get in touch to discuss your next digital project.
          </p>
          <a href="/contact">
            <Button size="lg">
              Start Your Project
            </Button>
          </a>
        </div>
      </Section>
    </>
  );
}
