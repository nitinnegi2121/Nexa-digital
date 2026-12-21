import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Premium Container Component
 * 
 * Design specs:
 * - Max width: 1240px
 * - Width: calc(100% - 48px) for proper edge spacing
 * - Responsive padding: 24px mobile, 24px tablet/desktop
 * - Centered: margin-inline: auto
 */
const Container: React.FC<ContainerProps> = ({ 
  children, 
  className
}) => {
  return (
    <div 
      className={cn(
        "w-[calc(100%-48px)] max-w-[1240px]",
        className
      )}
      style={{
        marginLeft: 'auto',
        marginRight: 'auto'
      }}
    >
      {children}
    </div>
  );
};

export default Container;
