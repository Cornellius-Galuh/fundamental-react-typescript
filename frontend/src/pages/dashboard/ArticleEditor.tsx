import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, Send } from "lucide-react"
import { Link } from "react-router-dom"

export function ArticleEditor() {
    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex items-center gap-4 mb-8">
                <Link to="/dashboard/articles">
                    <Button variant="ghost" size="icon" className="rounded-full pointer-events-none">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>

                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Tulis Artikel Baru</h1>
                    <p className="text-muted-foreground mt-1">Buat konten menarik untuk pembaca Anda.</p>
                </div>
            </div>

            <div className="grid gap-6 bg-card p-6 rounded-xl border shadow-sm">
                <div className="space-y-2 flex flex-col">
                    <label htmlFor="title" className="text-base font-semibold">Judul Artikel</label>
                    <Input id="title" placeholder="Masukkan judul yang memikat..." className="text-lg py-6" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2 flex flex-col">
                        <label htmlFor="category" className="font-semibold">Kategori</label>
                        <select id="category" className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                            <option value="">Pilih Kategori...</option>
                            <option value="tech">Teknologi</option>
                            <option value="economy">Ekonomi</option>
                            <option value="national">Nasional</option>
                        </select>
                    </div>
                    <div className="space-y-2 flex flex-col">
                        <label htmlFor="tags" className="font-semibold">Label / Tags</label>
                        <Input id="tags" placeholder="Misal: AI, StartUp (pisahkan koma)" />
                    </div>
                </div>

                <div className="space-y-2 flex flex-col">
                    <label htmlFor="excerpt" className="font-semibold">Ringkasan (Opsional)</label>
                    <Textarea
                        id="excerpt"
                        placeholder="Tulis sedikit ringkasan untuk menarik pembaca..."
                        className="resize-none h-20"
                    />
                </div>

                <div className="space-y-2 flex flex-col">
                    <label htmlFor="content" className="font-semibold">Isi Artikel</label>
                    <Textarea
                        id="content"
                        placeholder="Mulai menulis cerita Anda di sini..."
                        className="min-h-[400px] resize-y leading-relaxed"
                    />
                    <p className="text-xs text-muted-foreground text-right mt-1">Gunakan format paragraf biasa sementara ini.</p>
                </div>
            </div>

            <div className="flex items-center justify-end gap-4 mt-8">
                <Button variant="outline" className="gap-2">
                    <Save className="h-4 w-4" />
                    Simpan Draf
                </Button>
                <Button className="gap-2">
                    <Send className="h-4 w-4" />
                    Terbitkan Artikel
                </Button>
            </div>
        </div>
    )
}
