import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { HomePage } from "../../pages/HomePage";
import { NewsDetail } from "../../pages/NewsDetail";
import { CategoryPage } from "../../pages/CategoryPage";
import { SearchPage } from "../../pages/SearchPage";
import { ProfilePage } from "../../pages/ProfilePage";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHome } from "@/pages/dashboard/DashboardHome";
import { MyArticles } from "@/pages/dashboard/MyArticles";
import { ArticleEditor } from "@/pages/dashboard/ArticleEditor";
import { AllArticlesPage } from "@/pages/dashboard/admin/AllArticlesPage";
import { UsersPage } from "@/pages/dashboard/admin/UsersPage";
import { CategoriesPage } from "@/pages/dashboard/admin/CategoriesPage";
import { ModerationPage } from "@/pages/dashboard/admin/ModerationPage";
import { SettingsPage } from "@/pages/dashboard/SettingsPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { AuthorLayout } from "@/components/layout/AuthorLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/news/:id",
        element: <NewsDetail />,
      },
      // Rute dinamis untuk Kategori (misal: /category/teknologi)
      {
        path: "/category/:slug",
        element: <CategoryPage />,
      },
      // Rute untuk Pencarian (misal: /search?q=inovasi)
      {
        path: "/search",
        element: <SearchPage />,
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      }
    ],
  },

  // RUTE DASHBOARD ADMIN / PENULIS
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardHome />
      },
      {
        path: "users",
        element: <UsersPage />
      },
      {
        path: "all-articles",
        element: <AllArticlesPage />
      },
      {
        path: "categories",
        element: <CategoriesPage />
      },
      {
        path: "moderation",
        element: <ModerationPage />
      },
      {
        path: "settings",
        element: <SettingsPage />
      }
    ]
  },
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/author",
    element: <AuthorLayout />,
    children: [
      {
        index: true,
        // Untuk sementara kita numpang DashboardHome (atau Anda bisa bikin AuthorHome nanti)
        element: <DashboardHome />
      },
      {
        path: "articles",
        element: <MyArticles />
      },
      {
        path: "editor",
        element: <ArticleEditor />
      }
    ]
  },

  // RUTE ERROR / NOT FOUND
  {
    path: "*",
    element: (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h1 className="text-4xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground">Halaman tidak ditemukan</p>
        <a href="/" className="mt-6 text-primary hover:underline">Kembali ke Beranda</a>
      </div>
    )
  }
]);
