import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

/**
 * Premium Card Component
 * Subtle border, clean background
 * Optional hover effect
 */
const Card: React.FC<CardProps> = ({ 
  children, 
  className,
  hover = false
}) => {
  return (
    <div className={cn(
      "rounded-lg bg-[var(--surface)] border border-[var(--border)] p-6",
      hover && "transition-all duration-200 hover:border-[var(--accent-primary)]",
      className
    )}>
      {children}
    </div>
  );
};

export default Card;
