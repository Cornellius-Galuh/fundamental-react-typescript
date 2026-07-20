import * as React from "react";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BookmarkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  initialBookmarked?: boolean;
  articleId: string;
}

export const BookmarkButton = React.forwardRef<HTMLButtonElement, BookmarkButtonProps>(
  ({ className, initialBookmarked = false, articleId, ...props }, ref) => {
    const [isBookmarked, setIsBookmarked] = React.useState(initialBookmarked);

    const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Prevent default to avoid navigation if placed inside a Link
      e.preventDefault();
      // Optimistic update
      setIsBookmarked(!isBookmarked);
      // In reality, you'd call a service here to update backend
    };

    return (
      <Button
        ref={ref}
        variant="outline"
        size="sm"
        className={cn("gap-2 transition-all duration-200", isBookmarked && "bg-primary/10 border-primary/20", className)}
        onClick={handleToggle}
        {...props}
      >
        <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-primary text-primary")} />
        {isBookmarked ? "Saved" : "Save"}
      </Button>
    );
  }
);
BookmarkButton.displayName = "BookmarkButton";
