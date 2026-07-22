import { Search, Edit, Ban, CheckCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function UsersPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Manajemen Pengguna</h1>
                    <p className="text-muted-foreground mt-1">Atur hak akses dan status seluruh pengguna portal.</p>
                </div>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari nama atau email..." className="h-9" />
            </div>

            <div className="rounded-md border bg-card overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                        <tr>
                            <th className="px-6 py-3">Pengguna</th>
                            <th className="px-6 py-3">Peran (Role)</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Terakhir Login</th>
                            <th className="px-6 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4 flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=a" />
                                    <AvatarFallback>A</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">Andi Setiawan</p>
                                    <p className="text-xs text-muted-foreground">andi@salatiganews.com</p>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold">Super Admin</span>
                            </td>
                            <td className="px-6 py-4">
                                <span className="flex items-center gap-1 text-green-600 font-medium">
                                    <CheckCircle className="h-4 w-4" /> Aktif
                                </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">Hari ini, 08:30</td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                                    <Edit className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                        <tr className="border-b last:border-0 hover:bg-muted/30">
                            <td className="px-6 py-4 flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=b" />
                                    <AvatarFallback>B</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">Budi Penulis</p>
                                    <p className="text-xs text-muted-foreground">budi@gmail.com</p>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-semibold">Penulis</span>
                            </td>
                            <td className="px-6 py-4">
                                <span className="flex items-center gap-1 text-green-600 font-medium">
                                    <CheckCircle className="h-4 w-4" /> Aktif
                                </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">Kemarin, 14:15</td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                    <Ban className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                        <tr className="border-b last:border-0 hover:bg-muted/30 opacity-60">
                            <td className="px-6 py-4 flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>C</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">Spammer 123</p>
                                    <p className="text-xs text-muted-foreground">spam@iklan.com</p>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-semibold">Pembaca</span>
                            </td>
                            <td className="px-6 py-4">
                                <span className="flex items-center gap-1 text-destructive font-medium">
                                    <Ban className="h-4 w-4" /> Diblokir
                                </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">1 Bulan yang lalu</td>
                            <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                                    <Edit className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
