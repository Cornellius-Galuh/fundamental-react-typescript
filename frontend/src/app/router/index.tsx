import { createBrowserRouter } from "react-router";
import { AppLayout } from "../layouts/AppLayout";
import { HomePage } from "@/pages/HomePage";
import { CategoryPage } from "@/pages/CategoryPage";
import { ArticleDetailPage } from "@/pages/ArticleDetailPage";
import { SearchPage } from "@/pages/SearchPage";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHomePage } from "@/pages/dashboard/DashboardHomePage";
import { MyArticlesPage } from "@/pages/dashboard/MyArticlesPage";
import { ArticleEditorPage } from "@/pages/dashboard/ArticleEditorPage";
import { UsersPage } from "@/pages/dashboard/UsersPage";
import { AllArticlesPage } from "@/pages/dashboard/AllArticlesPage";
import { CategoriesPage } from "@/pages/dashboard/CategoriesPage";
import { CommentsModerationPage } from "@/pages/dashboard/CommentsModerationPage";
import { ReportsPage } from "@/pages/dashboard/ReportsPage";
import { SettingsPage } from "@/pages/dashboard/SettingsPage";

const NotFoundPlaceholder = () => <Section><Container><div className="p-8 text-center"><h1 className="text-4xl font-heading font-bold text-destructive">404 Not Found</h1></div></Container></Section>;

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "category/:slug",
        element: <CategoryPage />,
      },
      {
        path: "article/:slug",
        element: <ArticleDetailPage />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
      {
        path: "*",
        element: <NotFoundPlaceholder />,
      }
    ]
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardHomePage />,
      },
      {
        path: "articles",
        element: <MyArticlesPage />,
      },
      {
        path: "editor",
        element: <ArticleEditorPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
      {
        path: "all-articles",
        element: <AllArticlesPage />,
      },
      {
        path: "categories",
        element: <CategoriesPage />,
      },
      {
        path: "comments",
        element: <CommentsModerationPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ]
  }
]);
