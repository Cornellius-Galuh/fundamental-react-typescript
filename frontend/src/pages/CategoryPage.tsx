import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Loading } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { ArticleGrid } from "@/features/article/components/ArticleGrid";
import { articleService } from "@/features/article/services/article.service";
import type { Article, Category } from "@/features/article/types";

export const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCategoryData = async () => {
      if (!slug) return;
      setLoading(true);
      setError(false);
      try {
        const [categoriesData, articlesData] = await Promise.all([
          articleService.getCategories(),
          articleService.getByCategory(slug),
        ]);
        
        const currentCategory = categoriesData.find((c) => c.slug === slug);
        setCategory(currentCategory || null);
        setArticles(articlesData);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryData();
  }, [slug]);

  if (loading) {
    return (
      <Section className="min-h-[50vh] flex items-center justify-center">
        <Loading size="lg" text="Loading category..." />
      </Section>
    );
  }

  if (error) {
    return (
      <Section><Container><ErrorState /></Container></Section>
    );
  }

  if (!category) {
    return (
      <Section><Container><EmptyState title="Category Not Found" description="The category you are looking for does not exist." /></Container></Section>
    );
  }

  return (
    <Section>
      <Container>
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">
            {category.name}
          </h1>
          <p className="text-muted-foreground text-lg">
            Latest news and updates about {category.name}.
          </p>
        </div>

        {articles.length > 0 ? (
          <ArticleGrid articles={articles} columns={3} />
        ) : (
          <EmptyState title="No articles found" description={`There are currently no articles in the ${category.name} category.`} />
        )}
      </Container>
    </Section>
  );
};
