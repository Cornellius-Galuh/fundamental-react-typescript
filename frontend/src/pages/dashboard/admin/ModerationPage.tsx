import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Trash2, ShieldCheck, Flag } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function ModerationPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Moderasi Konten</h1>
                    <p className="text-muted-foreground mt-1">Tinjau komentar dan laporan pengguna demi menjaga komunitas.</p>
                </div>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari konten..." className="h-9" />
            </div>

            <Tabs defaultValue="comments" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="comments">Komentar Terbaru</TabsTrigger>
                    <TabsTrigger value="reports">Aduan / Laporan</TabsTrigger>
                </TabsList>

                <TabsContent value="comments">
                    <div className="rounded-md border bg-card overflow-x-auto">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Pengguna</th>
                                    <th className="px-6 py-3">Komentar</th>
                                    <th className="px-6 py-3">Pada Artikel</th>
                                    <th className="px-6 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-6 py-4 font-medium">Bambang S.</td>
                                    <td className="px-6 py-4 max-w-xs truncate" title="Sangat informatif, terima kasih!">
                                        Sangat informatif, terima kasih!
                                    </td>
                                    <td className="px-6 py-4 text-primary hover:underline cursor-pointer">Inovasi Teknologi 2026</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Hapus Komentar">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                                <tr className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-6 py-4 font-medium">Anonim 99</td>
                                    <td className="px-6 py-4 max-w-xs truncate text-destructive font-medium" title="Artikel sampah! Penulis tidak kompeten.">
                                        Artikel sampah! Penulis tidak kompeten.
                                    </td>
                                    <td className="px-6 py-4 text-primary hover:underline cursor-pointer">Dampak AI Terhadap Pendidikan...</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Hapus Komentar">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </TabsContent>

                <TabsContent value="reports">
                    <div className="rounded-md border bg-card overflow-x-auto">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Pelapor</th>
                                    <th className="px-6 py-3">Alasan Laporan</th>
                                    <th className="px-6 py-3">Tautan Konten</th>
                                    <th className="px-6 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-6 py-4 font-medium">Siti Pembaca</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-orange-600 font-medium">
                                        <Flag className="h-4 w-4" /> Mengandung Ujaran Kebencian
                                    </td>
                                    <td className="px-6 py-4 text-primary hover:underline cursor-pointer">Lihat Komentar</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600" title="Abaikan Laporan">
                                            <ShieldCheck className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Hapus Konten">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
