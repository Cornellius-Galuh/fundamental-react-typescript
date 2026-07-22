import { Search, Edit, Trash2, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function CategoriesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Kategori Berita</h1>
                    <p className="text-muted-foreground mt-1">Kelola rubrikasi dan topik portal Anda.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Tambah Kategori
                </Button>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari nama kategori..." className="h-9" />
            </div>

            <div className="rounded-md border bg-card overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                        <tr>
                            <th className="px-6 py-3">Nama Kategori</th>
                            <th className="px-6 py-3">Slug (URL)</th>
                            <th className="px-6 py-3">Jumlah Artikel</th>
                            <th className="px-6 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4 font-medium">Teknologi</td>
                            <td className="px-6 py-4 text-muted-foreground">/category/tech</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">142 Artikel</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4 font-medium">Ekonomi</td>
                            <td className="px-6 py-4 text-muted-foreground">/category/economy</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">89 Artikel</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
