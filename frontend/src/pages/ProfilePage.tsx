import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NewsCard } from "@/components/news/NewsCard"
import { CommentItem } from "@/components/community/CommentItem"

// Mock Data
const MOCK_USER = {
    name: "Pengguna Setia",
    email: "pengguna@example.com",
    avatar: "https://i.pravatar.cc/150?u=currentuser",
    joinDate: "Januari 2026"
}

const MOCK_BOOKMARKS = [
    {
        id: "1",
        title: "Perkembangan Teknologi Terkini di Indonesia",
        excerpt: "Menjelajahi inovasi-inovasi terbaru yang sedang hangat diperbincangkan.",
        category: "Tech",
        imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
        date: "20 Juli 2026"
    },
    {
        id: "2",
        title: "Dampak Ekonomi Global Terhadap Pasar Lokal",
        excerpt: "Analisis mendalam mengenai bagaimana pasar lokal beradaptasi dengan perubahan ekonomi dunia.",
        category: "Economy",
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
        date: "21 Juli 2026"
    }
]

const MOCK_HISTORY = [
    {
        id: "h1",
        author: {
            name: MOCK_USER.name,
            avatar: MOCK_USER.avatar
        },
        content: "Sangat setuju! Hal ini memang perlu mendapatkan perhatian khusus dari berbagai pihak.",
        date: "1 hari yang lalu",
        likes: 5
    }
]

export function ProfilePage() {
    return (
        <div className="pb-16 bg-muted/10 min-h-[calc(100vh-64px)]">
            <Container className="pt-10">
                {/* Header Profil */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-10 bg-background p-6 rounded-2xl border shadow-sm">
                    <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                        <AvatarImage src={MOCK_USER.avatar} alt={MOCK_USER.name} />
                        <AvatarFallback className="text-3xl">ME</AvatarFallback>
                    </Avatar>
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-heading font-bold mb-1">{MOCK_USER.name}</h1>
                        <p className="text-muted-foreground mb-2">{MOCK_USER.email}</p>
                        <p className="text-xs text-muted-foreground bg-muted inline-block px-2 py-1 rounded-md">
                            Bergabung sejak {MOCK_USER.joinDate}
                        </p>
                    </div>
                </div>

                {/* Konten Profil (Tabs) */}
                <Tabs defaultValue="bookmarks" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:w-[400px] mb-8">
                        <TabsTrigger value="bookmarks">Tersimpan</TabsTrigger>
                        <TabsTrigger value="comments">Riwayat Komentar</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="bookmarks" className="min-h-[400px]">
                        {MOCK_BOOKMARKS.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MOCK_BOOKMARKS.map(news => (
                                    <NewsCard 
                                        key={news.id}
                                        id={news.id}
                                        title={news.title}
                                        excerpt={news.excerpt}
                                        category={news.category}
                                        imageUrl={news.imageUrl}
                                        date={news.date}
                                        variant="medium"
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-muted-foreground border-2 border-dashed rounded-xl">
                                Belum ada berita yang disimpan.
                            </div>
                        )}
                    </TabsContent>
                    
                    <TabsContent value="comments" className="min-h-[400px] bg-background p-6 rounded-2xl border">
                        {MOCK_HISTORY.length > 0 ? (
                            <div className="space-y-6">
                                {MOCK_HISTORY.map(comment => (
                                    <div key={comment.id} className="border-b last:border-0 pb-6 last:pb-0">
                                        <p className="text-sm font-medium text-primary mb-2">Mengomentari berita:</p>
                                        <CommentItem comment={comment} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-muted-foreground border-2 border-dashed rounded-xl">
                                Anda belum memberikan komentar apa pun.
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </Container>
        </div>
    )
}
