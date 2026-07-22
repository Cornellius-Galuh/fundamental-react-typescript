import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginPage() {
    const navigate = useNavigate();

    // Fungsi simulasi login
    const handleLogin = (e: React.MouseEvent, role: 'admin' | 'user') => {
        e.preventDefault();

        // Di sini nantinya Anda bisa menaruh logika set Token/Cookies dari Backend
        if (role === 'admin') {
            navigate("/dashboard"); // Admin langsung ke Dashboard
        } else {
            navigate("/"); // User biasa & Author dilempar ke Portal (Home)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
            <div className="w-full max-w-md bg-card p-8 rounded-2xl border shadow-sm space-y-6">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold text-primary">Selamat Datang</h1>
                    <p className="text-muted-foreground">Silakan masuk ke akun Anda</p>
                </div>

                {/* Form Input (UI Saja) */}
                <div className="space-y-4">
                    <div className="space-y-2 flex flex-col">
                        <label htmlFor="email" className="text-sm font-semibold">Email</label>
                        <Input id="email" type="email" placeholder="nama@email.com" />
                    </div>

                    <div className="space-y-2 flex flex-col">
                        <label htmlFor="password" className="text-sm font-semibold">Kata Sandi</label>
                        <Input id="password" type="password" placeholder="••••••••" />
                    </div>
                </div>

                {/* Tombol Simulasi Peran */}
                <div className="pt-4 space-y-3">
                    <Button
                        className="w-full"
                        onClick={(e) => handleLogin(e, 'admin')}
                    >
                        Masuk sebagai Admin
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={(e) => handleLogin(e, 'user')}
                    >
                        Masuk sebagai Penulis / User
                    </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground mt-6">
                    Belum punya akun? <Link to="#" className="text-primary font-medium hover:underline">Daftar sekarang</Link>
                </div>
            </div>
        </div>
    )
}
