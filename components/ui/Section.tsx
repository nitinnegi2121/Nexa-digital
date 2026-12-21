import React from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  background?: "default" | "elevated" | "gradient";
  noPadding?: boolean;
}

/**
 * Section Component
 * 
 * Wraps content in a full-width section with background color
 * and contains children in the global Container component
 */
const Section: React.FC<SectionProps> = ({ 
  children, 
  className,
  containerClassName,
  id,
  background = "default",
  noPadding = false
}) => {
  const backgrounds = {
    default: "bg-[var(--background)]",
    elevated: "bg-[var(--surface)]",
    gradient: "bg-gradient-to-b from-[var(--surface)] to-[var(--background)]"
  };
  
  const paddingClasses = noPadding ? "" : "py-16 sm:py-20 lg:py-24";
  
  return (
    <section 
      id={id}
      className={cn(
        "w-full",
        backgrounds[background],
        paddingClasses,
        className
      )}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
};

export default Section;
