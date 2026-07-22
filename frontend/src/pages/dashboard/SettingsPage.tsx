import { Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function SettingsPage() {
    return (
        <div className="max-w-4xl space-y-6 pb-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-primary">Pengaturan Akun</h1>
                <p className="text-muted-foreground mt-1">Kelola informasi profil dan kata sandi Anda.</p>
            </div>

            <div className="grid gap-8">
                {/* Bagian Profil */}
                <div className="bg-card p-6 rounded-xl border shadow-sm space-y-6">
                    <h2 className="text-xl font-semibold border-b pb-2">Informasi Profil</h2>

                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                        <div className="flex flex-col items-center gap-3">
                            <Avatar className="h-24 w-24 border-2">
                                <AvatarImage src="https://i.pravatar.cc/150?u=admin" />
                                <AvatarFallback>AD</AvatarFallback>
                            </Avatar>
                            <Button variant="outline" size="sm">Ganti Foto</Button>
                        </div>

                        <div className="flex-1 space-y-4 w-full">
                            <div className="space-y-2 flex flex-col">
                                <label htmlFor="name" className="text-sm font-semibold">Nama Lengkap</label>
                                <Input id="name" defaultValue="Administrator Utama" />
                            </div>
                            <div className="space-y-2 flex flex-col">
                                <label htmlFor="email" className="text-sm font-semibold">Alamat Email</label>
                                <Input id="email" type="email" defaultValue="admin@menterikebenaran.com" />
                            </div>
                            <div className="space-y-2 flex flex-col">
                                <label htmlFor="bio" className="text-sm font-semibold">Bio Singkat</label>
                                <textarea
                                    id="bio"
                                    rows={3}
                                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                                    defaultValue="Mengawasi lalu lintas berita agar senantiasa akurat dan independen."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bagian Keamanan */}
                <div className="bg-card p-6 rounded-xl border shadow-sm space-y-6">
                    <h2 className="text-xl font-semibold border-b pb-2 text-destructive">Keamanan Akun</h2>

                    <div className="space-y-4 max-w-md">
                        <div className="space-y-2 flex flex-col">
                            <label htmlFor="current-password" className="text-sm font-semibold">Kata Sandi Saat Ini</label>
                            <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2 flex flex-col">
                            <label htmlFor="new-password" className="text-sm font-semibold">Kata Sandi Baru</label>
                            <Input id="new-password" type="password" />
                        </div>
                        <div className="space-y-2 flex flex-col">
                            <label htmlFor="confirm-password" className="text-sm font-semibold">Konfirmasi Kata Sandi Baru</label>
                            <Input id="confirm-password" type="password" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
                <Button variant="outline">Batal</Button>
                <Button className="gap-2">
                    <Save className="h-4 w-4" />
                    Simpan Perubahan
                </Button>
            </div>
        </div>
    )
}
