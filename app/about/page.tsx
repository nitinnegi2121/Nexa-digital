import React from "react";
import { Metadata } from "next";
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  Lightbulb, 
  Heart,
  TrendingUp,
  Shield
} from "lucide-react";
import { Section, Card } from "@/components/ui";
import { COMPANY_STATS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about NEXA DIGITAL - our mission, values, and the team behind innovative digital solutions that drive business growth.",
  openGraph: {
    title: "About Us | NEXA DIGITAL",
    description: "Learn about NEXA DIGITAL - our mission, values, and the team behind innovative digital solutions.",
  },
};

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We pursue excellence in every aspect of our work, from initial consultation to final delivery and beyond.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We believe in working closely with our clients as partners, fostering open communication and shared success.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay at the forefront of technology, constantly exploring new tools and methodologies to deliver cutting-edge solutions.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "We're genuinely passionate about creating digital experiences that make a meaningful difference for businesses and users.",
    },
    {
      icon: TrendingUp,
      title: "Growth Mindset",
      description: "We're committed to continuous learning and improvement, both for ourselves and our clients' businesses.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our client relationships and business dealings.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-32 pb-20 lg:pt-40 lg:pb-32" background="default">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Building <span className="gradient-text">Digital Excellence</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--foreground-muted)] mb-8">
            We're a digital agency passionate about creating innovative solutions 
            that help businesses thrive in the digital age.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {COMPANY_STATS.map((stat, index) => (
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

      {/* Mission & Vision */}
      <Section background="elevated">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Card className="p-8">
            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center mb-6">
              <Target size={28} className="text-white" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-4">
              Our Mission
            </h2>
            <p className="text-[var(--foreground-muted)] leading-relaxed">
              To empower businesses with innovative digital solutions that drive growth, 
              enhance user experiences, and create lasting value. We're committed to being 
              more than just a service provider – we're your strategic partner in digital 
              transformation.
            </p>
          </Card>

          <Card className="p-8">
            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center mb-6">
              <Eye size={28} className="text-white" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-4">
              Our Vision
            </h2>
            <p className="text-[var(--foreground-muted)] leading-relaxed">
              To be a trusted and innovative digital agency, known for delivering 
              exceptional results and building long-term partnerships. We envision helping 
              businesses of all sizes access world-class digital solutions.
            </p>
          </Card>
        </div>
      </Section>

      {/* Our Approach */}
      <Section background="default">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Approach</span>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)]">
              How we work with clients to deliver exceptional results
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Understanding Your Needs",
                description: "We begin by deeply understanding your business goals, challenges, and target audience through thorough discovery and consultation.",
              },
              {
                title: "Strategic Planning",
                description: "We develop a comprehensive strategy and roadmap tailored to your specific needs, ensuring alignment with your business objectives.",
              },
              {
                title: "Collaborative Execution",
                description: "We work closely with you throughout the development process, maintaining open communication and incorporating feedback at every stage.",
              },
              {
                title: "Quality Delivery",
                description: "We deliver polished, tested solutions that meet the highest standards of quality, performance, and user experience.",
              },
              {
                title: "Ongoing Partnership",
                description: "We provide continued support and optimization to ensure your digital solutions evolve with your business needs.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-purple)]/50 transition-colors duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[var(--foreground-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section background="elevated">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our Core <span className="gradient-text">Values</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} hover className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3">
                  {value.title}
                </h3>
                <p className="text-[var(--foreground-muted)]">
                  {value.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* What Sets Us Apart */}
      <Section background="default">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              What Sets Us <span className="gradient-text">Apart</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Client-Centric Approach",
                description: "Your success is our success. We take the time to understand your business, challenges, and goals, ensuring our solutions are perfectly aligned with your needs.",
              },
              {
                title: "Technical Excellence",
                description: "Our team consists of skilled developers, designers, and strategists who are experts in their respective fields and stay current with the latest technologies.",
              },
              {
                title: "Quality-Focused Development",
                description: "We prioritize clean code, rigorous testing, and best practices to deliver robust solutions that perform reliably and scale with your business.",
              },
              {
                title: "End-to-End Solutions",
                description: "From initial strategy to design, development, launch, and ongoing support, we provide comprehensive services that cover all aspects of your digital needs.",
              },
              {
                title: "Transparent Communication",
                description: "We believe in keeping you informed every step of the way. Regular updates, clear timelines, and honest feedback are core to how we work.",
              },
              {
                title: "Long-Term Partnership",
                description: "We don't just complete projects and move on. We build lasting relationships, providing ongoing support and helping your digital presence evolve with your business.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-purple)]/50 transition-colors duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[var(--foreground-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
