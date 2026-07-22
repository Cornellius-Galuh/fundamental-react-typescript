import { useParams } from "react-router-dom"
import { Clock, User } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { ShareButton } from "@/components/news/ShareButton"
import { BookmarkButton } from "@/components/news/BookmarkButton"
import { CommentSection } from "@/components/community/CommentSection"
import { DiscussionCard } from "@/components/community/DiscussionCard"

// Data palsu (Mock Data) untuk simulasi
const MOCK_NEWS = {
    id: "1",
    title: "Revolusi AI: Bagaimana Kecerdasan Buatan Mengubah Cara Kita Bekerja",
    content: `Kecerdasan buatan (AI) telah berkembang pesat dari sekadar konsep fiksi ilmiah menjadi alat sehari-hari yang esensial. Saat ini, AI tidak hanya digunakan untuk tugas-tugas sederhana, tetapi juga mampu melakukan analisis tingkat tinggi yang sebelumnya hanya bisa dilakukan oleh pakar manusia.

Perubahan paling mencolok terlihat di sektor industri kreatif dan teknologi informasi. Para desainer kini menggunakan AI generatif untuk merancang konsep awal, sementara programmer memanfaatkan asisten cerdas untuk menulis dan menguji kode lebih cepat.

"Kami melihat peningkatan efisiensi hingga 40% sejak mengadopsi sistem kecerdasan buatan dalam alur kerja kami," ujar Dr. Alan, seorang analis data senior. Namun, di balik semua kemudahan ini, muncul pula tantangan baru terkait etika dan keamanan data yang harus segera diatasi oleh para pembuat kebijakan.

Ke depannya, manusia dan mesin diprediksi tidak akan saling menggantikan, melainkan berkolaborasi secara sinergis. Pekerjaan-pekerjaan baru yang berfokus pada manajemen dan kurasi AI akan bermunculan, membuka peluang tak terbatas bagi mereka yang mau beradaptasi.`,
    category: "Teknologi",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    date: "22 Juli 2026",
    author: "Budi Santoso"
}

export function NewsDetail() {
    // Hook ini ajaib! Ia akan menyedot angka/huruf dari link URL browser (misal: /news/123 -> id = "123")
    const { id } = useParams()

    // Nanti, kita akan menyedot berita sungguhan dari server menggunakan 'id' ini.
    // Untuk saat ini, kita gunakan data palsu:
    const article = MOCK_NEWS

    return (
        <article className="pb-16">
            {/* 1. Bagian Jejak Navigasi (Breadcrumb) */}
            <div className="bg-muted/30 py-4 border-b">
                <Container>
                    <PageBreadcrumb
                        items={[
                            { label: "Home", href: "/" },
                            { label: article.category, href: `/category/${article.category.toLowerCase()}` },
                            { label: "Artikel" }
                        ]}
                    />
                </Container>
            </div>

            <Container className="max-w-4xl mt-8">
                {/* 2. Bagian Judul dan Info Penulis */}
                <header className="mb-8 text-center md:text-left">
                    <Badge className="mb-4 text-sm px-3 py-1">{article.category}</Badge>
                    <h1 className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-muted-foreground text-sm font-medium border-y py-4">
                        <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            {article.author}
                        </div>
                        <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {article.date}
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                            <BookmarkButton />
                            <ShareButton title={article.title} url={`https://salatiganews.com/news/${article.id}`} />
                        </div>
                    </div>
                </header>

                {/* 3. Gambar Utama (Hero Image) membentang lebar */}
                <div className="overflow-hidden rounded-xl mb-12 shadow-sm">
                    <AspectRatio ratio={16 / 9}>
                        <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </AspectRatio>
                </div>

                {/* 4. Isi Artikel Utama */}
                <div className="mx-auto max-w-3xl">
                    <div className="text-foreground/90 leading-relaxed font-sans space-y-6">
                        {/* Trik ajaib memecah teks panjang menjadi paragraf-paragraf yang rapi */}
                        {article.content.split("\n\n").map((paragraph, index) => (
                            <p key={index} className="text-lg md:text-xl text-justify md:text-left">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>

                {/* 5. Kolom Komentar */}
                <div className="mx-auto max-w-3xl">
                    <CommentSection />
                </div>

                {/* 6. Diskusi Terhangat Lainnya */}
                <div className="mt-16 pt-8 border-t">
                    <h3 className="text-2xl font-heading font-bold mb-6">Diskusi Terhangat Lainnya</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <DiscussionCard 
                            id="d1"
                            title="Bagaimana regulasi baru akan mempengaruhi startup lokal?"
                            author={{ name: "Siti Aminah", avatar: "https://i.pravatar.cc/150?u=siti" }}
                            commentCount={45}
                            likesCount={120}
                            timeAgo="2 jam yang lalu"
                        />
                        <DiscussionCard 
                            id="d2"
                            title="Prediksi tren teknologi kuartal depan menurut para pakar"
                            author={{ name: "Agus Pratama", avatar: "https://i.pravatar.cc/150?u=agus" }}
                            commentCount={32}
                            likesCount={89}
                            timeAgo="5 jam yang lalu"
                        />
                    </div>
                </div>
            </Container>
        </article>
    )
}
