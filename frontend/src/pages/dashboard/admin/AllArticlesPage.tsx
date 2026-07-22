import { Search, EyeOff, BarChart2, CheckCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function AllArticlesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Semua Artikel</h1>
                    <p className="text-muted-foreground mt-1">Pantau dan moderasi seluruh artikel dari semua penulis.</p>
                </div>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari judul artikel..." className="h-9" />
            </div>

            <div className="rounded-md border bg-card overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                        <tr>
                            <th className="px-6 py-3">Artikel</th>
                            <th className="px-6 py-3">Penulis</th>
                            <th className="px-6 py-3">Kategori</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4">
                                <p className="font-medium">Inovasi Teknologi 2026</p>
                                <p className="text-xs text-muted-foreground">Dipublikasikan 20 Jul 2026</p>
                            </td>
                            <td className="px-6 py-4 flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=a" />
                                    <AvatarFallback>A</AvatarFallback>
                                </Avatar>
                                <span>Andi Setiawan</span>
                            </td>
                            <td className="px-6 py-4">Teknologi</td>
                            <td className="px-6 py-4">
                                <span className="flex items-center gap-1 text-green-600 font-medium">
                                    <CheckCircle className="h-4 w-4" /> Publik
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" title="Lihat Statistik">
                                    <BarChart2 className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Turunkan (Unpublish)">
                                    <EyeOff className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4">
                                <p className="font-medium">Dampak Ekonomi Global</p>
                                <p className="text-xs text-muted-foreground">Draf (Belum Terbit)</p>
                            </td>
                            <td className="px-6 py-4 flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=b" />
                                    <AvatarFallback>B</AvatarFallback>
                                </Avatar>
                                <span>Budi Penulis</span>
                            </td>
                            <td className="px-6 py-4">Ekonomi</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-semibold">Draf</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" title="Lihat Pratinjau">
                                    <BarChart2 className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
