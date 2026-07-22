import { NavLink } from "react-router-dom"
import {
    LayoutDashboard,
    FileText,
    PenTool,
    Settings,
    LogOut,
    Home,
    Users,
    Layers,
    ShieldAlert
} from "lucide-react"
import { cn } from "@/lib/utils"

const adminItems = [
    { title: "Beranda", icon: LayoutDashboard, href: "/dashboard" },
    { title: "Pengguna", icon: Users, href: "/dashboard/users" },
    { title: "Semua Artikel", icon: FileText, href: "/dashboard/all-articles" },
    { title: "Kategori", icon: Layers, href: "/dashboard/categories" },
    { title: "Moderasi", icon: ShieldAlert, href: "/dashboard/moderation" },
]


export function Sidebar({ className }: { className?: string }) {
    return (
        <aside className={cn("flex flex-col h-full bg-background border-r", className)}>
            <div className="flex h-16 items-center px-6 border-b shrink-0">
                <span className="font-bold text-lg text-primary">Panel Admin</span>
            </div>

            <div className="flex-1 py-6 flex flex-col gap-6 px-3 overflow-y-auto">

                {/* Menu Super Admin */}
                <div className="flex flex-col gap-1">
                    <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Menu Super Admin
                    </div>
                    {adminItems.map((item) => (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            end={item.href === "/dashboard"}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.title}
                        </NavLink>
                    ))}
                </div>

                {/* Menu Pengaturan */}
                <div className="flex flex-col gap-1">
                    <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Umum
                    </div>
                    <NavLink
                        to="/dashboard/settings"
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <Settings className="h-4 w-4" />
                        Pengaturan
                    </NavLink>
                </div>
            </div>

            <div className="p-4 border-t shrink-0 flex flex-col gap-2">
                <NavLink
                    to="/"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                    <Home className="h-4 w-4" />
                    Kembali ke Portal
                </NavLink>
                <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors text-left w-full">
                    <LogOut className="h-4 w-4" />
                    Keluar
                </button>
            </div>
        </aside>
    )
}
