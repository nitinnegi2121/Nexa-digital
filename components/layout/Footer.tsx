import React, { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Github, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO, VOXSCRIPT_CASE_STUDY } from "@/lib/constants";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import CurrentYear from "./CurrentYear";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#070510] border-t border-white/[0.08]">
      <Container>
        <div className="py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <Link href="/" className="inline-block mb-4" aria-label="NEXA DIGITAL Home">
                <Logo size="sm" />
              </Link>
              <p className="text-[13.5px] leading-relaxed text-[#A1A1B5] max-w-xs mb-6">
                {COMPANY_INFO.tagline}.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.09] text-[12px] text-[#D4D4E4] hover:text-white hover:bg-[#8B5CF6]/20 hover:border-[#A855F7]/45 transition-all duration-200"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={VOXSCRIPT_CASE_STUDY.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.09] text-[12px] text-[#D4D4E4] hover:text-white hover:bg-[#8B5CF6]/20 hover:border-[#A855F7]/45 transition-all duration-200"
                >
                  <span>VoxScript AI</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 md:col-start-6">
              <h2 className="text-[14px] font-semibold text-white mb-4">
                Quick Links
              </h2>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13.5px] text-[#A1A1B5] hover:text-[#C084FC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/work/voxscript-ai"
                    className="text-[13.5px] text-[#A1A1B5] hover:text-[#C084FC] transition-colors"
                  >
                    VoxScript AI Case Study
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Legal */}
            <div className="md:col-span-4">
              <h2 className="text-[14px] font-semibold text-white mb-4">
                Contact &amp; Legal
              </h2>
              <ul className="space-y-3 text-[13.5px] text-[#A1A1B5] mb-5">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Mail size={15} className="text-[#C084FC] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <MapPin size={15} className="text-[#C084FC] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.location}</span>
                </li>
              </ul>
              <div className="flex items-center gap-4 text-[12.5px] text-[#9E9EB5]">
                <Link href="/privacy" className="hover:text-[#C084FC] transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-white/15">·</span>
                <Link href="/terms" className="hover:text-[#C084FC] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-3 text-[12.5px] text-[#8E8EA6]">
            <p>
              © <Suspense fallback={<span>2026</span>}><CurrentYear /></Suspense> {COMPANY_INFO.name}. All rights reserved.
            </p>
            <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
