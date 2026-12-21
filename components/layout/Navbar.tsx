"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";

/**
 * Premium Minimal Navbar
 * Height: 80px
 * Clean, professional layout with refined typography
 */
const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#09090B]/95 backdrop-blur-lg border-b border-[var(--border)]">
      <Container>
        <nav className="flex items-center justify-between h-20">
          {/* Logo - Premium Wordmark */}
          <Link
            href="/"
            className="text-[21px] font-bold tracking-tight hover:opacity-90 transition-opacity"
            style={{ 
              letterSpacing: '-0.01em',
              color: '#A78BFA'
            }}
            aria-label="NEXA DIGITAL Home"
          >
            NEXA DIGITAL
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative text-[15px] font-medium transition-colors duration-200",
                    isActive(link.href)
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Get Started Button - Beautiful Premium CTA */}
          <div className="hidden lg:block">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] text-white text-[14px] font-semibold shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105 active:scale-100 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[var(--foreground)] hover:text-[var(--accent-primary)] transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-[var(--background)] z-40 overflow-y-auto">
          <Container>
            <nav className="py-8">
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "block px-4 py-3 rounded-lg text-base font-medium transition-colors",
                        isActive(link.href)
                          ? "text-[var(--accent-primary)] bg-[var(--surface)]"
                          : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)]"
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
                  className="block w-full h-12 flex items-center justify-center rounded-lg bg-[var(--accent-primary)] text-white font-medium hover:bg-[var(--accent-primary-dark)] transition-colors"
                >
                  Get Started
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
