import type { Article, Category, Author } from "@/features/article/types";

export const mockCategories: Category[] = [
  { id: "c1", name: "National", slug: "national" },
  { id: "c2", name: "Business", slug: "business" },
  { id: "c3", name: "Economy", slug: "economy" },
  { id: "c4", name: "Tech", slug: "tech" },
  { id: "c5", name: "Sport", slug: "sport" },
];

export const mockAuthors: Author[] = [
  {
    id: "a1",
    name: "John Doe",
    avatarUrl: "https://i.pravatar.cc/150?u=a1",
  },
  {
    id: "a2",
    name: "Jane Smith",
    avatarUrl: "https://i.pravatar.cc/150?u=a2",
  },
];

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "Global Markets Rally as Tech Giants Announce Breakthrough AI Models",
    slug: "global-markets-rally-tech-giants-ai",
    excerpt: "Major technology companies have unveiled their latest artificial intelligence models, causing a significant surge in global stock markets and promising new enterprise capabilities.",
    content: "Full content of the article goes here. In a stunning turn of events...",
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[0],
    category: mockCategories[3], // Tech
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Central Bank Keeps Interest Rates Steady Amid Inflation Concerns",
    slug: "central-bank-keeps-rates-steady",
    excerpt: "The central bank has decided to hold interest rates at their current levels, citing ongoing concerns about sticky inflation in the services sector.",
    content: "Full content of the article goes here...",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[1],
    category: mockCategories[2], // Economy
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    readTime: "4 min read",
  },
  {
    id: "3",
    title: "National Election Results: Incumbent Party Secures Narrow Victory",
    slug: "national-election-results-incumbent-victory",
    excerpt: "After a closely fought campaign, the incumbent party has managed to secure a narrow majority in parliament, promising continuity in policy.",
    content: "Full content of the article goes here...",
    coverImage: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[0],
    category: mockCategories[0], // National
    publishedAt: new Date(Date.now() - 259200000).toISOString(),
    readTime: "7 min read",
  },
  {
    id: "4",
    title: "Startup 'EcoDrive' Raises $50M to Revolutionize EV Charging",
    slug: "startup-ecodrive-raises-50m",
    excerpt: "EcoDrive, a prominent EV startup, has successfully closed its Series B funding round, aiming to deploy ultra-fast charging stations nationwide.",
    content: "Full content of the article goes here...",
    coverImage: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[1],
    category: mockCategories[1], // Business
    publishedAt: new Date(Date.now() - 345600000).toISOString(),
    readTime: "3 min read",
  },
  {
    id: "5",
    title: "Championship Finals: Underdogs Claim Historic Victory",
    slug: "championship-finals-underdogs-victory",
    excerpt: "In an unprecedented turn of events, the underdog team claimed the championship title with a buzzer-beating goal in the final seconds.",
    content: "Full content of the article goes here...",
    coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[0],
    category: mockCategories[4], // Sport
    publishedAt: new Date(Date.now() - 432000000).toISOString(),
    readTime: "6 min read",
  },
  {
    id: "6",
    title: "New Advances in Quantum Computing Announced at Global Summit",
    slug: "new-advances-quantum-computing",
    excerpt: "Researchers have unveiled a breakthrough in quantum error correction, bringing practical quantum computers one step closer to reality.",
    content: "Full content of the article goes here...",
    coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200&auto=format&fit=crop",
    author: mockAuthors[1],
    category: mockCategories[3], // Tech
    publishedAt: new Date(Date.now() - 518400000).toISOString(),
    readTime: "8 min read",
  }
];
