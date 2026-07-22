import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { NewsCard } from "@/components/news/NewsCard"
import { NewsletterSection } from "@/components/sections/NewsletterSection"
import { Separator } from "@/components/ui/separator"

// Data Palsu Sementara (Mock Data)
const MOCK_NEWS = [
    {
        id: "1",
        title: "Revolusi AI: Bagaimana Kecerdasan Buatan Mengubah Cara Kita Bekerja",
        excerpt: "Kecerdasan buatan tidak lagi sekadar fiksi ilmiah. Dari otomatisasi tugas repetitif hingga analisis data kompleks, AI kini menjadi tulang punggung industri modern.",
        category: "Teknologi",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
        date: "22 Juli 2026",
    },
    {
        id: "2",
        title: "Pasar Saham Melonjak Pasca Pengumuman Suku Bunga Baru",
        excerpt: "Indeks harga saham gabungan mencetak rekor tertinggi sepanjang masa setelah bank sentral memutuskan untuk menahan suku bunga acuan.",
        category: "Ekonomi",
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
        date: "21 Juli 2026",
    },
    {
        id: "3",
        title: "Menjelajahi Keindahan Tersembunyi di Timur Indonesia",
        excerpt: "Bosan dengan destinasi wisata yang itu-itu saja? Saatnya Anda memasukkan gugusan pulau eksotis ini ke dalam daftar liburan Anda berikutnya.",
        category: "Gaya Hidup",
        imageUrl: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80",
        date: "20 Juli 2026",
    },
    {
        id: "4",
        title: "Krisis Iklim: Ilmuwan Peringatkan Suhu Ekstrem di Berbagai Belahan Dunia",
        excerpt: "Laporan terbaru menunjukkan peningkatan anomali suhu yang signifikan. Langkah drastis diperlukan untuk mencegah dampak kerusakan permanen.",
        category: "Lingkungan",
        imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
        date: "19 Juli 2026",
    },
]

export function HomePage() {
    // Kita pecah datanya untuk bagian berbeda
    const heroArticle = MOCK_NEWS[0]
    const gridArticles = MOCK_NEWS.slice(1, 4) // Mengambil data ke-2 sampai ke-4
    const trendingArticles = MOCK_NEWS.slice(0, 4) // Mengambil 4 data teratas

    return (
        <>
            <Section className="pb-0 pt-8">
                <Container>
                    {/* Bagian Atas: Berita Utama (Hero) & Kolom Trending */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* Kiri: Berita Utama (Porsi 8 dari 12 kolom layar) */}
                        <div className="lg:col-span-8">
                            <h2 className="text-2xl font-heading font-bold mb-6 border-b pb-2">Sorotan Utama</h2>
                            <NewsCard {...heroArticle} variant="large" />
                        </div>

                        {/* Kanan: Berita Terpopuler (Porsi 4 dari 12 kolom layar) */}
                        <div className="lg:col-span-4">
                            <h2 className="text-2xl font-heading font-bold mb-6 border-b pb-2">Sedang Trending</h2>
                            <div className="flex flex-col gap-6">
                                {trendingArticles.map((article) => (
                                    <NewsCard key={`trending-${article.id}`} {...article} variant="small" />
                                ))}
                            </div>
                        </div>

                    </div>
                </Container>
            </Section>

            <Container className="my-8">
                {/* Garis pemisah horizontal */}
                <Separator />
            </Container>

            {/* Bagian Bawah: Grid Berita Terbaru */}
            <Section className="pt-0">
                <Container>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-heading font-bold">Berita Terbaru</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {gridArticles.map((article) => (
                            <NewsCard key={`grid-${article.id}`} {...article} variant="medium" />
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Memanggil Komponen Kotak Langganan Email */}
            <NewsletterSection />
        </>
    )
}
