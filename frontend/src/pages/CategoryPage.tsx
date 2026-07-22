import { useParams } from "react-router-dom"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb"
import { NewsCard } from "@/components/news/NewsCard"

// Data palsu
const MOCK_CATEGORY_NEWS = Array(6).fill(null).map((_, i) => ({
    id: String(i + 1),
    title: `Berita Kategori Terbaru ${i + 1}: Perubahan Besar di Industri`,
    excerpt: "Sebuah inovasi baru baru saja diluncurkan dan diprediksi akan mengubah cara kita berinteraksi dengan dunia digital selamanya.",
    category: "Kategori",
    imageUrl: `https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80`,
    date: "22 Juli 2026"
}))

export function CategoryPage() {
    // Mengambil nama kategori dari URL (misal: /category/teknologi -> slug = "teknologi")
    const { slug } = useParams()

    // Ubah slug ("teknologi") menjadi huruf kapital di awal ("Teknologi")
    const categoryName = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "Kategori"

    return (
        <div className="pb-16">
            {/* Jejak Navigasi Kategori */}
            <div className="bg-muted/30 py-4 border-b">
                <Container>
                    <PageBreadcrumb
                        items={[
                            { label: "Home", href: "/" },
                            { label: categoryName }
                        ]}
                    />
                </Container>
            </div>

            <Section>
                <Container>
                    <header className="mb-10 text-center md:text-left">
                        <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                            Berita {categoryName}
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Kumpulan berita dan artikel terbaru seputar {categoryName.toLowerCase()}.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_CATEGORY_NEWS.map((news) => (
                            <NewsCard
                                key={news.id}
                                id={news.id}
                                title={news.title}
                                excerpt={news.excerpt}
                                category={categoryName}
                                imageUrl={news.imageUrl}
                                date={news.date}
                                variant="medium"
                            />
                        ))}
                    </div>
                </Container>
            </Section>
        </div>
    )
}
