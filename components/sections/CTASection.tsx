import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Section, Button } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

const CTASection: React.FC = () => {
  return (
    <Section background="default">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--accent-purple-dark)] via-[var(--accent-purple)] to-[var(--accent-purple-light)] p-8 sm:p-12 lg:p-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8">
            Let's discuss your project and explore how we can help you achieve 
            your business goals with innovative digital solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button 
                size="lg"
                className="bg-white text-[var(--accent-purple-dark)] hover:bg-white/90 shadow-xl group"
              >
                Start Your Project
                <ArrowRight 
                  size={20} 
                  className="ml-2 group-hover:translate-x-1 transition-transform" 
                  aria-hidden="true"
                />
              </Button>
            </Link>
            <a href={`mailto:${COMPANY_INFO.email}`}>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white"
              >
                <Mail size={20} className="mr-2" aria-hidden="true" />
                Email Us
              </Button>
            </a>
          </div>

          <p className="mt-8 text-white/70 text-sm">
            Free consultation • No obligation • Quick response
          </p>
        </div>
      </div>
    </Section>
  );
};

export default CTASection;
