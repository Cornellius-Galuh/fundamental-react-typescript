import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { articleService } from "@/features/article/services/article.service";
import type { Article } from "@/features/article/types";

export const AllArticlesPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    articleService.getAll().then(data => setArticles(data));
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">All Articles</h1>
        <p className="text-muted-foreground mt-1">Global view of all publications across the platform.</p>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[400px]">Title</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Published</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.id}>
                <TableCell className="font-medium line-clamp-1 mt-2 border-0">{article.title}</TableCell>
                <TableCell>{article.author.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{article.category.name}</Badge>
                </TableCell>
                <TableCell>{new Date(article.publishedAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-sm text-primary hover:underline">View</button>
                    <button className="text-sm text-destructive hover:underline">Delete</button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
