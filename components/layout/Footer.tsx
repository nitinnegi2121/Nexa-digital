import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Youtube } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/constants";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

const Footer: React.FC = () => {
  const currentYear = 2024;

  const socials = [
    { label: "GitHub", href: "https://github.com/nitinnegi2121", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitin-singh122/", icon: Linkedin },
    { label: "Twitter", href: "https://x.com/NitinSingh21650", icon: Twitter },
    { label: "YouTube", href: "https://www.youtube.com/@nh-2123", icon: Youtube },
  ];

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
                {COMPANY_INFO.tagline}. We create innovative digital solutions for modern businesses.
              </p>
              <div className="flex items-center gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[#D4D4E4] hover:text-white hover:bg-[#8B5CF6]/25 hover:border-[#A855F7]/50 transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 md:col-start-6">
              <h3 className="text-[14px] font-semibold text-white mb-4">
                Quick Links
              </h3>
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
              </ul>
            </div>

            {/* Contact Us */}
            <div className="md:col-span-4">
              <h3 className="text-[14px] font-semibold text-white mb-4">
                Contact Us
              </h3>
              <ul className="space-y-3 text-[13.5px] text-[#A1A1B5]">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Mail size={15} className="text-[#C084FC] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Phone size={15} className="text-[#C084FC] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <MapPin size={15} className="text-[#C084FC] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.location}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-3 text-[12.5px] text-[#8E8EA6]">
            <p>© {currentYear} {COMPANY_INFO.name}. All rights reserved.</p>
            <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
