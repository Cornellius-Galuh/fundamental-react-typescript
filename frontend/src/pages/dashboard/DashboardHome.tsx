import { FileText, Eye, MessageSquare, TrendingUp } from "lucide-react"
import { AnalyticsCard } from "../../components/dashboard/AnalyticsCard"

export function DashboardHome() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-primary">Beranda Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                    Selamat datang kembali! Berikut ringkasan performa artikel Anda.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <AnalyticsCard
                    title="Total Artikel"
                    value="12"
                    icon={FileText}
                    description="+2 dari bulan lalu"
                />
                <AnalyticsCard
                    title="Total Tayangan"
                    value="14.2K"
                    icon={Eye}
                    description="+15% dari bulan lalu"
                />
                <AnalyticsCard
                    title="Total Komentar"
                    value="128"
                    icon={MessageSquare}
                    description="+4 komentar baru hari ini"
                />
                <AnalyticsCard
                    title="Keterlibatan"
                    value="4.6%"
                    icon={TrendingUp}
                    description="+0.2% dari minggu lalu"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-6">
                <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow-sm p-6">
                    <h3 className="font-semibold leading-none tracking-tight mb-4">Aktivitas Terkini</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center gap-4 border-b last:border-0 pb-4 last:pb-0">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <div>
                                    <p className="text-sm font-medium">Anda mempublikasikan "Inovasi Teknologi 2026"</p>
                                    <p className="text-xs text-muted-foreground">2 hari yang lalu</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow-sm p-6">
                    <h3 className="font-semibold leading-none tracking-tight mb-4">Artikel Populer</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex flex-col gap-1 border-b last:border-0 pb-4 last:pb-0">
                                <p className="text-sm font-medium hover:underline cursor-pointer">Dampak AI Terhadap Pendidikan Menengah</p>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <Eye className="h-3 w-3" /> 4.2K tayangan
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
