import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { 
  Code2, 
  Palette, 
  PenTool,
  Smartphone, 
  Target, 
  ShoppingCart, 
  Cloud,
  Webhook,
  Wrench,
  ArrowRight,
  CheckCircle2,
  LucideIcon
} from "lucide-react";
import { Section, Card, Button } from "@/components/ui";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description: "Comprehensive digital services including web development, UI/UX design, mobile apps, digital strategy, e-commerce, and cloud solutions.",
  openGraph: {
    title: "Our Services | NEXA DIGITAL",
    description: "Comprehensive digital services including web development, UI/UX design, mobile apps, digital strategy, e-commerce, and cloud solutions.",
  },
};

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Palette,
  PenTool,
  Smartphone,
  Target,
  ShoppingCart,
  Cloud,
  Webhook,
  Wrench,
};

export default function ServicesPage() {
  const process = [
    {
      step: "1",
      title: "Discovery",
      description: "We start by understanding your business, goals, challenges, and target audience through detailed consultations.",
    },
    {
      step: "2",
      title: "Strategy",
      description: "We develop a comprehensive strategy and roadmap tailored to your specific needs and objectives.",
    },
    {
      step: "3",
      title: "Design",
      description: "Our designers create intuitive, visually stunning interfaces that engage users and reflect your brand.",
    },
    {
      step: "4",
      title: "Development",
      description: "Our developers build robust, scalable solutions using the latest technologies and best practices.",
    },
    {
      step: "5",
      title: "Testing",
      description: "Rigorous quality assurance ensures your solution works flawlessly across all devices and scenarios.",
    },
    {
      step: "6",
      title: "Launch & Support",
      description: "We deploy your solution and provide ongoing support, maintenance, and optimization.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-32 pb-20 lg:pt-40 lg:pb-32" background="default">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Digital Solutions That <span className="gradient-text">Drive Results</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--foreground-muted)]">
            From strategy to execution, we provide end-to-end digital services 
            that transform your business and exceed your expectations.
          </p>
        </div>
      </Section>

      {/* Services Grid */}
      <Section background="elevated">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Comprehensive solutions tailored to your unique business needs
          </p>
        </div>

        <div className="space-y-12">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isEven = index % 2 === 0;
            
            return (
              <Card 
                key={service.id} 
                className="p-8 lg:p-12"
                hover
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Icon & Title Column */}
                  <div className={!isEven ? 'lg:order-2' : ''}>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center mb-6">
                      {Icon && <Icon size={32} className="text-white" aria-hidden="true" />}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-[var(--foreground-muted)] mb-6">
                      {service.description}
                    </p>
                    <Link href="/contact">
                      <Button variant="outline" className="group">
                        Get Started
                        <ArrowRight 
                          size={18} 
                          className="ml-2 group-hover:translate-x-1 transition-transform" 
                          aria-hidden="true"
                        />
                      </Button>
                    </Link>
                  </div>

                  {/* Features Column */}
                  <div className={!isEven ? 'lg:order-1' : ''}>
                    <h4 className="text-lg font-semibold text-[var(--foreground)] mb-4">
                      What's Included:
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li 
                          key={idx}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2 
                            size={20} 
                            className="text-[var(--accent-purple)] flex-shrink-0 mt-0.5" 
                            aria-hidden="true"
                          />
                          <span className="text-[var(--foreground-muted)]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Our Process */}
      <Section background="default">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            A proven approach that ensures successful project delivery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {process.map((step, index) => (
            <Card key={index} className="p-6 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">{step.step}</span>
              </div>
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3 mt-2">
                {step.title}
              </h3>
              <p className="text-[var(--foreground-muted)]">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Technologies */}
      <Section background="elevated">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            We work with cutting-edge technologies to build robust, scalable solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              category: "Frontend",
              technologies: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
            },
            {
              category: "Backend",
              technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs"],
            },
            {
              category: "DevOps & Cloud",
              technologies: ["AWS", "Docker", "Kubernetes", "CI/CD", "Vercel", "Azure"],
            },
          ].map((tech, index) => (
            <Card key={index} className="p-6">
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-4">
                {tech.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tech.technologies.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-[var(--surface-elevated)] text-sm text-[var(--foreground-muted)] border border-[var(--border)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="default">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--accent-purple-dark)] via-[var(--accent-purple)] to-[var(--accent-purple-light)] p-8 sm:p-12 lg:p-16">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Let's discuss how our services can help you achieve your business goals.
            </p>
            <Link href="/contact">
              <Button 
                size="lg"
                className="bg-white text-[var(--accent-purple-dark)] hover:bg-white/90 shadow-xl"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
