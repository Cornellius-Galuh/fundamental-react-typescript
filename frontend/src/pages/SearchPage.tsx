import { useState, useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SearchBar } from "@/components/common/SearchBar";
import { ArticleGrid } from "@/features/article/components/ArticleGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { Loading } from "@/components/common/Loading";
import { articleService } from "@/features/article/services/article.service";
import type { Article } from "@/features/article/types";

export const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Simple client-side search simulation
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.trim().length > 2) {
        setLoading(true);
        setHasSearched(true);
        const allArticles = await articleService.getAll();
        const filtered = allArticles.filter(
          (a) =>
            a.title.toLowerCase().includes(query.toLowerCase()) ||
            a.excerpt.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setLoading(false);
      } else if (query.trim().length === 0) {
        setResults([]);
        setHasSearched(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <Section>
      <Container className="max-w-4xl">
        <div className="mb-10">
          <h1 className="text-3xl font-heading font-bold mb-6">Search Articles</h1>
          <SearchBar 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            className="h-14 text-lg"
          />
        </div>

        {loading ? (
          <div className="py-12"><Loading /></div>
        ) : hasSearched && results.length > 0 ? (
          <div>
            <p className="text-muted-foreground mb-6">Found {results.length} results for "{query}"</p>
            <ArticleGrid articles={results} columns={2} />
          </div>
        ) : hasSearched && results.length === 0 ? (
          <EmptyState 
            title="No results found" 
            description={`We couldn't find any articles matching "${query}". Try different keywords.`} 
          />
        ) : null}
      </Container>
    </Section>
  );
};
