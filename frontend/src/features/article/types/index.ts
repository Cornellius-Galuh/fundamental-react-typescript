export interface Author {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string;
  author: Author;
  category: Category;
  publishedAt: string;
  readTime: string;
}
