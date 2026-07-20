import * as React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ className, title = "Something went wrong", message = "An error occurred while loading the data. Please try again.", onRetry, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[250px] flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center animate-in fade-in-50",
          className
        )}
        {...props}
      >
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h3 className="text-xl font-heading font-semibold text-destructive">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          {message}
        </p>
        {onRetry && (
          <Button
            variant="outline"
            className="mt-6 border-destructive/30 hover:bg-destructive/10 text-destructive"
            onClick={onRetry}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    );
  }
);
ErrorState.displayName = "ErrorState";
