import { useState, useEffect } from "react";
import { Link } from "react-router";
import { PenTool } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArticleGrid } from "@/features/article/components/ArticleGrid";
import { articleService } from "@/features/article/services/article.service";
import { EmptyState } from "@/components/common/EmptyState";
import type { Article } from "@/features/article/types";

export const MyArticlesPage = () => {
  const [publishedArticles, setPublishedArticles] = useState<Article[]>([]);
  const [draftArticles, setDraftArticles] = useState<Article[]>([]);

  useEffect(() => {
    articleService.getAll().then(articles => {
      setPublishedArticles(articles.slice(0, 4));
      setDraftArticles(articles.slice(4, 5));
    });
  }, []);

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">My Articles</h1>
          <p className="text-muted-foreground mt-1">Manage your published news and drafts.</p>
        </div>
        <Link to="/dashboard/editor" className={buttonVariants({ variant: "default", className: "gap-2" })}>
          <PenTool className="h-4 w-4" />
          Write New Article
        </Link>
      </div>

      <Tabs defaultValue="published" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="published">Published ({publishedArticles.length})</TabsTrigger>
          <TabsTrigger value="drafts">Drafts ({draftArticles.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="published" className="outline-none">
          {publishedArticles.length > 0 ? (
            <ArticleGrid articles={publishedArticles} columns={2} />
          ) : (
            <EmptyState 
              title="No published articles yet" 
              description="Write your first story and share it with the world." 
            />
          )}
        </TabsContent>
        
        <TabsContent value="drafts" className="outline-none">
          {draftArticles.length > 0 ? (
            <div className="opacity-70">
              <ArticleGrid articles={draftArticles} columns={2} />
            </div>
          ) : (
            <EmptyState 
              title="No drafts" 
              description="You have no pending articles." 
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
