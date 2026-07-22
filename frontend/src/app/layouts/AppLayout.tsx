import { Outlet } from "react-router-dom"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* <Outlet /> adalah tempat di mana halaman-halaman seperti Home atau NewsDetail akan muncul (diapit Navbar dan Footer) */}
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
