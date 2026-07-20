import type { Article, Category } from "../types";
import { mockArticles, mockCategories } from "@/services/mock/mockData";

export const articleService = {
  /**
   * Get all articles
   */
  async getAll(): Promise<Article[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArticles), 800); // Simulate network delay
    });
  },

  /**
   * Get featured article (usually the latest or editor's pick)
   */
  async getFeatured(): Promise<Article> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArticles[0]), 500);
    });
  },

  /**
   * Get trending articles
   */
  async getTrending(limit: number = 5): Promise<Article[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArticles.slice(0, limit)), 700);
    });
  },

  /**
   * Get articles by category slug
   */
  async getByCategory(slug: string, limit?: number): Promise<Article[]> {
    return new Promise((resolve) => {
      const filtered = mockArticles.filter((a) => a.category.slug === slug);
      setTimeout(() => resolve(limit ? filtered.slice(0, limit) : filtered), 600);
    });
  },
  
  /**
   * Get a single article by slug
   */
  async getBySlug(slug: string): Promise<Article | null> {
    return new Promise((resolve) => {
      const article = mockArticles.find((a) => a.slug === slug);
      setTimeout(() => resolve(article || null), 500);
    });
  },

  /**
   * Get all categories
   */
  async getCategories(): Promise<Category[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCategories), 300);
    });
  }
};
