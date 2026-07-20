import * as React from "react";
import { FolderX } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-in fade-in-50",
          className
        )}
        {...props}
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          {icon || <FolderX className="h-10 w-10 text-muted-foreground" />}
        </div>
        <h3 className="mt-6 text-xl font-heading font-semibold text-primary">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
            {description}
          </p>
        )}
        {action && <div className="mt-6">{action}</div>}
      </div>
    );
  }
);
EmptyState.displayName = "EmptyState";
