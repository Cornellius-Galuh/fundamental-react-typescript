import { useSearchParams } from "react-router-dom"
import { Section } from "@/components/layout/Section"
import { Container } from "@/components/layout/Container"
import { NewsCard } from "@/components/news/NewsCard"

// Data palsu
const MOCK_SEARCH_RESULTS = Array(4).fill(null).map((_, i) => ({
    id: String(i + 1),
    title: `Hasil Pencarian ${i + 1}: Terkait Kata Kunci Anda`,
    excerpt: "Ini adalah contoh ringkasan berita yang relevan dengan apa yang sedang Anda cari di portal kami.",
    category: "Pencarian",
    imageUrl: `https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80`,
    date: "22 Juli 2026"
}))

export function SearchPage() {
    // Berbeda dengan useParams yang mengambil '/search/x', 
    // useSearchParams mengambil data di belakang tanda tanya: '/search?q=x'
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q") || ""

    return (
        <div className="pb-16">
            <Section>
                <Container>
                    <header className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                        Hasil Pencarian
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Menampilkan hasil untuk: <span className="font-semibold text-foreground">"{query}"</span>
                    </p>
                </header>

                {query ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_SEARCH_RESULTS.map((news) => (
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
                    <div className="text-center py-20 bg-muted/30 rounded-xl border border-dashed">
                        <p className="text-muted-foreground text-lg">
                            Silakan ketikkan sesuatu di kotak pencarian untuk memulai.
                        </p>
                    </div>
                )}
                </Container>
            </Section>
        </div>
    )
}
