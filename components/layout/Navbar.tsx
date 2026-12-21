"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-[#070510]/90 backdrop-blur-xl border-white/10"
          : "bg-[#070510]/70 backdrop-blur-md border-white/[0.06]"
      )}
    >
      <Container>
        <nav className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="hover:opacity-90 transition-opacity"
            aria-label="NEXA DIGITAL Home"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative py-2 text-[14px] font-medium transition-colors duration-200",
                      active
                        ? "text-white"
                        : "text-[#B8B8CC] hover:text-white"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-[2px] h-[2.5px] rounded-full bg-gradient-to-r from-[#C084FC] to-[#7C3AED] shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="btn-purple inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg text-[14px] font-semibold group"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#C084FC] transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-[#070510]/98 backdrop-blur-xl z-40 overflow-y-auto border-t border-white/10">
          <Container>
            <nav className="py-8">
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-lg text-base font-medium transition-colors",
                        isActive(link.href)
                          ? "text-white bg-[#8B5CF6]/15 border border-[#8B5CF6]/30"
                          : "text-[#B8B8CC] hover:text-white hover:bg-white/5"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-purple w-full h-12 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold"
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;
