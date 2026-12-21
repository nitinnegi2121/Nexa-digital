import React from "react";
import {
  HeroSection,
  ServicesSection,
  ProjectsSection,
  AboutSection,
  WhyChooseUsSection,
  CTASection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
      <WhyChooseUsSection />
      <CTASection />
    </>
  );
}
