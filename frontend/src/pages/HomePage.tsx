import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Loading } from "@/components/common/Loading";
import { ErrorState } from "@/components/common/ErrorState";
import { NewsletterSection } from "@/components/shared/NewsletterSection";
import { HeroArticle } from "@/features/article/components/HeroArticle";
import { ArticleGrid } from "@/features/article/components/ArticleGrid";
import { TrendingSection } from "@/features/article/components/TrendingSection";
import { CategorySection } from "@/features/article/components/CategorySection";
import { articleService } from "@/features/article/services/article.service";
import type { Article, Category } from "@/features/article/types";

export const HomePage = () => {
  const [featured, setFeatured] = useState<Article | null>(null);
  const [latest, setLatest] = useState<Article[]>([]);
  const [trending, setTrending] = useState<Article[]>([]);
  const [techCategory, setTechCategory] = useState<{ category: Category; articles: Article[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [featuredData, latestData, trendingData, techArticles, categories] = await Promise.all([
        articleService.getFeatured(),
        articleService.getAll(),
        articleService.getTrending(4),
        articleService.getByCategory("tech", 4),
        articleService.getCategories(),
      ]);

      setFeatured(featuredData);
      setLatest(latestData.slice(1, 7)); // Skip featured
      setTrending(trendingData);
      
      const techCat = categories.find((c) => c.slug === "tech");
      if (techCat) {
        setTechCategory({ category: techCat, articles: techArticles });
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <Section className="min-h-[70vh] flex items-center justify-center">
        <Loading size="lg" text="Loading latest news..." />
      </Section>
    );
  }

  if (error || !featured) {
    return (
      <Section>
        <Container>
          <ErrorState onRetry={fetchData} />
        </Container>
      </Section>
    );
  }

  return (
    <>
      {/* Featured Section */}
      <Section className="pt-6 md:pt-10">
        <Container>
          <HeroArticle article={featured} />
        </Container>
      </Section>

      {/* Main Content & Sidebar */}
      <Section>
        <Container>
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Latest News */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-heading font-bold text-primary">Latest News</h2>
              </div>
              <ArticleGrid articles={latest} columns={2} />
            </div>

            {/* Sidebar (Trending) */}
            <aside className="w-full lg:w-[350px] shrink-0">
              <div className="sticky top-24">
                <TrendingSection articles={trending} />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Category Section (Tech) */}
      {techCategory && (
        <Section className="bg-muted/30">
          <Container>
            <CategorySection category={techCategory.category} articles={techCategory.articles} />
          </Container>
        </Section>
      )}

      {/* Newsletter */}
      <NewsletterSection />
    </>
  );
};
