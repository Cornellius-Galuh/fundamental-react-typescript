import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit, Trash2, Plus, Search } from "lucide-react"
import { Link } from "react-router-dom"

export function MyArticles() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Artikel Saya</h1>
                    <p className="text-muted-foreground mt-1">Kelola semua artikel Anda (Draf dan yang sudah Terbit).</p>
                </div>
                <Link to="/dashboard/editor">
                    <Button className="pointer-events-none">
                        <Plus className="mr-2 h-4 w-4" /> Tulis Artikel
                    </Button>
                </Link>

            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari artikel..." className="h-9" />
            </div>

            <Tabs defaultValue="published" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="published">Sudah Terbit</TabsTrigger>
                    <TabsTrigger value="drafts">Draf</TabsTrigger>
                </TabsList>

                <TabsContent value="published">
                    <div className="rounded-md border bg-card">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Judul Artikel</th>
                                    <th className="px-6 py-3">Kategori</th>
                                    <th className="px-6 py-3">Tanggal Terbit</th>
                                    <th className="px-6 py-3">Tayangan</th>
                                    <th className="px-6 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-6 py-4 font-medium">Inovasi Teknologi 2026</td>
                                    <td className="px-6 py-4">Teknologi</td>
                                    <td className="px-6 py-4">20 Juli 2026</td>
                                    <td className="px-6 py-4">1.2K</td>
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
                </TabsContent>

                <TabsContent value="drafts">
                    <div className="rounded-md border bg-card">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Judul Artikel</th>
                                    <th className="px-6 py-3">Kategori</th>
                                    <th className="px-6 py-3">Terakhir Diubah</th>
                                    <th className="px-6 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-6 py-4 font-medium">Dampak Ekonomi Global</td>
                                    <td className="px-6 py-4">Ekonomi</td>
                                    <td className="px-6 py-4">Hari ini, 10:45</td>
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
                </TabsContent>
            </Tabs>
        </div>
    )
}
