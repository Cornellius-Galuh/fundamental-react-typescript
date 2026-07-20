import * as React from "react";
import { cn } from "@/lib/utils";
import { ArticleCardSmall } from "./ArticleCardSmall";
import type { Article } from "../types";

interface TrendingSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  articles: Article[];
}

export const TrendingSection = ({ title = "Trending Now", articles, className, ...props }: TrendingSectionProps) => {
  return (
    <div className={cn("bg-muted/30 p-6 rounded-xl border", className)} {...props}>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1.5 h-6 bg-accent rounded-full"></div>
        <h2 className="text-xl font-heading font-bold text-primary">{title}</h2>
      </div>
      
      <div className="flex flex-col gap-6">
        {articles.map((article, index) => (
          <React.Fragment key={article.id}>
            <ArticleCardSmall article={article} showIndex={index + 1} />
            {index < articles.length - 1 && <div className="h-px bg-border/60 w-full" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
