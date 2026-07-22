import { Outlet } from "react-router-dom"
import { Sidebar } from "../dashboard/Sidebar"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export function DashboardLayout() {
    return (
        <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
            {/* Sidebar Desktop (Lebarnya 64, disembunyikan di layar HP) */}
            <div className="hidden md:block w-64 fixed h-screen top-0 left-0">
                <Sidebar className="w-full" />
            </div>

            {/* Mobile Header (Hanya muncul di layar HP) */}
            <div className="md:hidden flex items-center justify-between p-4 border-b bg-background sticky top-0 z-30 shadow-sm">
                <span className="font-bold text-lg text-primary">Panel Admin</span>
                <Sheet>
                    <SheetTrigger className="p-2 rounded-md hover:bg-muted outline-none">
                        <Menu className="h-5 w-5" />
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-64 border-r-0">
                        <SheetHeader className="sr-only">
                            <SheetTitle>Navigasi Admin</SheetTitle>
                        </SheetHeader>
                        <Sidebar className="w-full border-r-0" />
                    </SheetContent>
                </Sheet>
            </div>

            {/* Area Konten Utama */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen w-full">
                <main className="flex-1 p-4 md:p-8">
                    {/* Outlet ini akan memunculkan halaman dashboard yang aktif */}
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
