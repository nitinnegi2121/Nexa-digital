import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md";
}

export const Logo: React.FC<LogoProps> = ({ className, size = "md" }) => {
  const iconSize = size === "sm" ? 26 : 30;

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="nexaLogoGrad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <path
          d="M5 29L10.2 7H16.2L21.1 20.5L24.8 7H31L25.8 29H19.8L14.9 15.6L11.2 29H5Z"
          fill="url(#nexaLogoGrad)"
        />
      </svg>
      <span
        className={cn(
          "font-extrabold tracking-[0.04em] leading-none",
          size === "sm" ? "text-[17px]" : "text-[19px]"
        )}
      >
        <span className="text-white">NEXA </span>
        <span className="text-[#A855F7]">DIGITAL</span>
      </span>
    </span>
  );
};

export default Logo;
