import { Link } from "react-router";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Article } from "../types";

interface HeroArticleProps {
  article: Article;
}

export const HeroArticle = ({ article }: HeroArticleProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border">
      <div className="relative aspect-video md:aspect-square lg:aspect-[4/3] overflow-hidden">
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
      </div>
      
      <div className="p-6 md:p-8 flex flex-col justify-center h-full">
        <Link to={`/article/${article.slug}`} className="block">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4 leading-tight hover:text-accent transition-colors">
            {article.title}
          </h2>
        </Link>
        <p className="text-muted-foreground text-lg mb-6 line-clamp-3">
          {article.excerpt}
        </p>
        
        <div className="flex items-center gap-4 mt-auto">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
            <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-foreground">{article.author.name}</span>
            <div className="flex items-center text-xs text-muted-foreground gap-2">
              <time dateTime={article.publishedAt}>{formattedDate}</time>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {article.readTime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
