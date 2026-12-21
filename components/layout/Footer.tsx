import React from "react";
import Link from "next/link";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/constants";
import Container from "@/components/ui/Container";
import { Mail, Share2, Link2, Code, Image } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = 2024;

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)]">
      <Container>
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link
                href="/"
                className="text-2xl font-bold gradient-text inline-block mb-4"
              >
                {COMPANY_INFO.name}
              </Link>
              <p className="text-[var(--foreground-muted)] mb-6 max-w-md">
                {COMPANY_INFO.tagline}. We create innovative digital solutions 
                for modern businesses.
              </p>
              <div className="space-y-3 text-sm text-[var(--foreground-muted)]">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-[var(--accent-purple)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-[var(--accent-purple)] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--foreground-muted)] hover:text-[var(--accent-purple)] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4">
                Follow Our Work
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] mb-6">
                Stay updated with our latest projects and insights
              </p>
              <div className="space-y-2">
                <Link
                  href="/privacy"
                  className="block text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-purple)] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="block text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-purple)] transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-[var(--border)]">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--foreground-muted)]">
              <p>
                © {currentYear} {COMPANY_INFO.name}. All rights reserved.
              </p>
              <p className="text-xs">
                Built with Next.js, TypeScript, and Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
