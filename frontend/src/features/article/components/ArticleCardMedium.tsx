import { Link } from "react-router";
import { Clock } from "lucide-react";
import type { Article } from "../types";

interface ArticleCardMediumProps {
  article: Article;
}

export const ArticleCardMedium = ({ article }: ArticleCardMediumProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group flex flex-col gap-3">
      <Link to={`/article/${article.slug}`} className="relative aspect-[4/3] rounded-lg overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">
          {article.category.name}
        </div>
      </Link>
      
      <div className="flex flex-col flex-1">
        <Link to={`/article/${article.slug}`} className="block mb-2">
          <h3 className="text-lg font-heading font-bold text-primary leading-tight hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {article.excerpt}
        </p>
        
        <div className="flex items-center text-xs text-muted-foreground gap-2 mt-auto">
          <span className="font-medium text-foreground">{article.author.name}</span>
          <span>&bull;</span>
          <time dateTime={article.publishedAt}>{formattedDate}</time>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>
      </div>
    </article>
  );
};
