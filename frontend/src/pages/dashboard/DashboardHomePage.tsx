import { useState, useEffect } from "react";
import { BarChart3, Users, FileText, Eye } from "lucide-react";
import { AnalyticsCard } from "@/features/dashboard/components/AnalyticsCard";
import { ArticleGrid } from "@/features/article/components/ArticleGrid";
import { articleService } from "@/features/article/services/article.service";
import type { Article } from "@/features/article/types";

export const DashboardHomePage = () => {
  const [mockArticles, setMockArticles] = useState<Article[]>([]);

  useEffect(() => {
    articleService.getAll().then(articles => setMockArticles(articles.slice(0, 3)));
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Overview</h1>
        <p className="text-muted-foreground mt-1">Here is what's happening with your articles today.</p>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <AnalyticsCard 
          title="Total Views" 
          value="124.5K" 
          icon={Eye} 
          trend="12.5%" 
        />
        <AnalyticsCard 
          title="Total Likes" 
          value="45.2K" 
          icon={BarChart3} 
          trend="5.2%" 
        />
        <AnalyticsCard 
          title="Articles Published" 
          value="128" 
          icon={FileText} 
          trend="2" 
        />
        <AnalyticsCard 
          title="New Followers" 
          value="1,240" 
          icon={Users} 
          trend="8.1%" 
          isPositive={false}
        />
      </div>

      {/* Recent Top Articles */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold">Top Performing Articles</h2>
        </div>
        <ArticleGrid articles={mockArticles} columns={3} />
      </div>
    </div>
  );
};
