import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/**
 * Premium Button Component
 * 
 * Variants:
 * - primary: Vibrant purple gradient
 * - secondary: Subtle surface with border
 * - outline: Border with transparent background
 * - ghost: Minimal hover state
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-primary)] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";
    
    const variants = {
      primary: "bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-primary-dark)] text-white hover:opacity-90 shadow-lg shadow-purple-500/20",
      secondary: "bg-[var(--surface-elevated)] text-[var(--foreground)] hover:bg-[var(--border)] border border-[var(--border)]",
      outline: "border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface)] hover:border-[var(--accent-primary)]",
      ghost: "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)]"
    };
    
    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-6 text-base",
      lg: "h-12 px-8 text-base"
    };
    
    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
