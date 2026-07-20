import * as React from "react";
import { cn } from "@/lib/utils";
import { ArticleCardMedium } from "./ArticleCardMedium";
import type { Article } from "../types";

interface ArticleGridProps extends React.HTMLAttributes<HTMLDivElement> {
  articles: Article[];
  columns?: 2 | 3 | 4;
}

export const ArticleGrid = ({ articles, columns = 3, className, ...props }: ArticleGridProps) => {
  const gridColumns = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-8", gridColumns[columns], className)} {...props}>
      {articles.map((article) => (
        <ArticleCardMedium key={article.id} article={article} />
      ))}
    </div>
  );
};
