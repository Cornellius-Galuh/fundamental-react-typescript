import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("py-8 md:py-12 lg:py-16", className)}
        {...props}
      >
        {children}
      </section>
    );
  }
);
Section.displayName = "Section";
