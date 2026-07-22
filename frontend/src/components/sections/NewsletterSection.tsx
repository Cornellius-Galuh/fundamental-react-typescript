import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Container } from "@/components/layout/Container"

export function NewsletterSection() {
    return (
        <section className="bg-muted py-16 mt-12">
            <Container>
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
                    {/* Ikon Surat dengan Latar Belakang Lingkaran Halus */}
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                        <Mail className="h-8 w-8 text-primary" />
                    </div>

                    <h2 className="text-3xl font-heading font-bold mb-4">
                        Berlangganan Buletin Kami
                    </h2>
                    <p className="text-muted-foreground mb-8 text-lg">
                        Dapatkan berita terbaru, wawasan eksklusif, dan analisis mendalam langsung di kotak masuk email Anda setiap minggu.
                    </p>

                    {/* Kotak Email dan Tombol (bersebelahan) */}
                    <form className="flex w-full max-w-md items-center space-x-2" onSubmit={(e) => e.preventDefault()}>
                        <Input
                            type="email"
                            placeholder="Alamat email Anda..."
                            required
                            className="flex-1 bg-background"
                        />
                        <Button type="submit">Langganan</Button>
                    </form>

                    <p className="text-xs text-muted-foreground mt-4">
                        Kami menghargai privasi Anda. Tidak ada spam, jaminan pembatalan kapan saja.
                    </p>
                </div>
            </Container>
        </section>
    )
}
