import { Link } from "react-router";
import type { Article } from "../types";

interface ArticleCardSmallProps {
  article: Article;
  showIndex?: number;
}

export const ArticleCardSmall = ({ article, showIndex }: ArticleCardSmallProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group flex gap-4 items-start">
      {showIndex !== undefined && (
        <span className="text-3xl font-heading font-bold text-muted-foreground/30 mt-[-4px]">
          {String(showIndex).padStart(2, "0")}
        </span>
      )}
      
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-bold text-accent uppercase tracking-wider mb-1">
          {article.category.name}
        </div>
        <Link to={`/article/${article.slug}`} className="block mb-1">
          <h4 className="text-base font-heading font-bold text-primary leading-snug hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h4>
        </Link>
        <div className="flex items-center text-[11px] text-muted-foreground gap-1.5">
          <span className="font-medium">{article.author.name}</span>
          <span>&bull;</span>
          <time dateTime={article.publishedAt}>{formattedDate}</time>
        </div>
      </div>

      <Link to={`/article/${article.slug}`} className="relative shrink-0 w-20 h-20 rounded-md overflow-hidden bg-muted">
        <img
          src={article.coverImage}
          alt={article.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
      </Link>
    </article>
  );
};
