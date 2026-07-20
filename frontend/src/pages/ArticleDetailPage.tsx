import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Loading } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { articleService } from "@/features/article/services/article.service";
import { ShareButton } from "@/components/common/ShareButton";
import { BookmarkButton } from "@/features/bookmark/components/BookmarkButton";
import { CommentSection } from "@/features/comment/components/CommentSection";
import type { Article } from "@/features/article/types";

export const ArticleDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        const data = await articleService.getBySlug(slug);
        setArticle(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <Section className="min-h-[50vh] flex items-center justify-center">
        <Loading size="lg" text="Loading article..." />
      </Section>
    );
  }

  if (!article) {
    return (
      <Section><Container><EmptyState title="Article Not Found" description="This article might have been removed or the link is broken." /></Container></Section>
    );
  }

  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="pb-16">
      {/* Header */}
      <header className="bg-muted/30 pt-16 pb-12 border-b">
        <Container className="max-w-4xl">
          <Link to={`/category/${article.category.slug}`}>
            <Badge className="mb-6">{article.category.name}</Badge>
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary leading-tight mb-6">
            {article.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {article.excerpt}
          </p>
          
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={article.author.avatarUrl} />
              <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium text-foreground">{article.author.name}</div>
              <div className="flex items-center text-sm text-muted-foreground gap-2 mt-1">
                <time dateTime={article.publishedAt}>{formattedDate}</time>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* Cover Image */}
      <Container className="max-w-5xl -mt-8 relative z-10 mb-12">
        <div className="aspect-[21/9] md:aspect-[21/9] w-full overflow-hidden rounded-xl shadow-lg border bg-background">
          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
        </div>
      </Container>

      {/* Content */}
      <Container className="max-w-3xl">
        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-heading prose-a:text-accent">
          {/* Placeholder for real markdown/html rendering */}
          <p>{article.content}</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.</p>
          <h2>The Impact on the Industry</h2>
          <p>Ut id nisl quis enim dignissim sagittis. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est.</p>
          <blockquote>"This is a revolutionary step forward that will change how we interact with technology." - Industry Expert</blockquote>
          <p>Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi.</p>
        </div>

        {/* Interaction Bar */}
        <div className="flex items-center justify-between py-8 mt-8 border-t border-b">
          <div className="flex gap-4">
            <ShareButton url={`http://localhost:5173/article/${article.slug}`} title={article.title} />
          </div>
          <div>
            <BookmarkButton articleId={article.id} />
          </div>
        </div>

        {/* Comments */}
        <div className="mt-12">
          <CommentSection 
            articleId={article.id} 
            comments={[
              {
                id: "c1",
                author: { name: "Alex Reader" },
                content: "This is a very insightful article. I've always wondered how these changes would impact the broader market.",
                createdAt: new Date(Date.now() - 3600000).toISOString(),
                likes: 12,
                replies: [
                  {
                    id: "r1",
                    author: { name: "Sam Analyst" },
                    content: "Exactly! The implications are huge if you look at the Q3 projections.",
                    createdAt: new Date(Date.now() - 1800000).toISOString(),
                    likes: 3
                  }
                ]
              },
              {
                id: "c2",
                author: { name: "Maria Garcia" },
                content: "I disagree with some points. The historical context is completely missing from this analysis.",
                createdAt: new Date(Date.now() - 7200000).toISOString(),
                likes: 5
              }
            ]} 
          />
        </div>
      </Container>
    </article>
  );
};
