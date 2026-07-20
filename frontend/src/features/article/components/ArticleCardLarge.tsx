import { Link } from "react-router";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Article } from "../types";

interface ArticleCardLargeProps {
  article: Article;
}

export const ArticleCardLarge = ({ article }: ArticleCardLargeProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group flex flex-col bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border">
      <Link to={`/article/${article.slug}`} className="relative aspect-video overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary/90">
            {article.category.name}
          </Badge>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-1">
        <Link to={`/article/${article.slug}`} className="block mb-3">
          <h3 className="text-xl md:text-2xl font-heading font-bold text-primary leading-tight hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm mb-5 line-clamp-2 flex-1">
          {article.excerpt}
        </p>
        
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border/50">
          <Avatar className="h-8 w-8">
            <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
            <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-xs text-foreground">{article.author.name}</span>
            <div className="flex items-center text-[10px] text-muted-foreground gap-1.5">
              <time dateTime={article.publishedAt}>{formattedDate}</time>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="h-2.5 w-2.5" />
                {article.readTime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
