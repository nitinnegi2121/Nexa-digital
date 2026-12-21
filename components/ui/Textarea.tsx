import React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');
    
    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-sm font-medium text-[var(--foreground)] mb-2"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={cn(
            "w-full px-4 py-3 rounded-lg bg-[var(--surface)] border text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] transition-colors duration-200 resize-none",
            error 
              ? "border-[var(--error)] focus:border-[var(--error)] focus:ring-[var(--error)]" 
              : "border-[var(--border)] focus:border-[var(--accent-purple)] focus:ring-1 focus:ring-[var(--accent-purple)]",
            "focus:outline-none",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p 
            id={`${textareaId}-error`}
            className="mt-1 text-sm text-[var(--error)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;
