"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Users, Lightbulb, Heart } from "lucide-react";
import { Section, Button } from "@/components/ui";

const AboutSection: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering quality that exceeds expectations.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients as partners to achieve shared success.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and creative solutions to stay ahead.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "We're passionate about creating digital experiences that make a difference.",
    },
  ];

  return (
    <Section background="elevated">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Building <span className="gradient-text">Digital Excellence</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] mb-6">
            NEXA DIGITAL is a full-service digital agency dedicated to transforming 
            businesses through innovative technology and creative design. Our team brings 
            together expertise in web development, design, and digital strategy to deliver 
            solutions that drive real business growth.
          </p>
          <p className="text-lg text-[var(--foreground-muted)] mb-8">
            We believe in building strong partnerships with our clients, understanding 
            their unique challenges, and crafting tailored solutions that deliver measurable 
            results. From startups to growing businesses, we help companies achieve their 
            digital transformation goals.
          </p>
          <Link href="/about">
            <Button variant="outline" size="lg">
              Learn More About Us
            </Button>
          </Link>
        </motion.div>

        {/* Right Column - Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-purple)] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-[var(--foreground-muted)]">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;
