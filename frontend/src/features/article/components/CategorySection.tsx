import * as React from "react";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ArticleGrid } from "./ArticleGrid";
import { buttonVariants } from "@/components/ui/button";
import type { Article, Category } from "../types";

interface CategorySectionProps extends React.HTMLAttributes<HTMLDivElement> {
  category: Category;
  articles: Article[];
}

export const CategorySection = ({ category, articles, className, ...props }: CategorySectionProps) => {
  return (
    <section className={cn("py-8", className)} {...props}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-primary rounded-full"></div>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-tight">
            {category.name}
          </h2>
        </div>
        <Link to={`/category/${category.slug}`} className={buttonVariants({ variant: "ghost", className: "hidden sm:inline-flex hover:bg-muted text-muted-foreground hover:text-foreground" })}>
          See all <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
      
      <ArticleGrid articles={articles} columns={3} />
      
      <div className="mt-8 text-center sm:hidden">
        <Link to={`/category/${category.slug}`} className={buttonVariants({ variant: "outline", className: "w-full" })}>
          See all {category.name}
        </Link>
      </div>
    </section>
  );
};
