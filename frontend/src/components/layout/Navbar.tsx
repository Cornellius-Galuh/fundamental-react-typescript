import { Link, useNavigate } from "react-router-dom"
import { Container } from "./Container"
import { Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchBar } from "@/components/ui/search-bar"
import { NotificationDropdown } from "@/components/layout/NotificationDropdown"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const CATEGORIES = [
    { name: "Home", path: "/" },
    { name: "Economy", path: "/category/economy" },
    { name: "Business", path: "/category/business" },
    { name: "World", path: "/category/world" },
    { name: "National", path: "/category/national" },
    { name: "Sport", path: "/category/sport" },
    { name: "Tech", path: "/category/tech" },
]

export function Navbar() {
    const navigate = useNavigate();
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Container className="flex h-16 items-center justify-between">
                {/*bagian kiri navbar*/}
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-heading font-bold tracking-tight text-primary">
                            SALATIGA
                            <span className="text-accent text-sm ml-1 font-sans text-primary">NEWS</span>
                        </span>
                    </Link>
                </div>

                {/*bagian tengah navbar*/}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    {CATEGORIES.map((category) => (
                        <Link
                            key={category.path}
                            to={category.path}
                            className="transition-colors hover:text-primary text-muted-foreground">
                            {category.name}
                        </Link>
                    ))}
                </nav>

                {/*bagian kanan navbar*/}
                <div className="flex items-center gap-2 md:gap-4">
                    {/* SearchBar tampil di Desktop, disembunyikan di HP */}
                    <div className="hidden md:block w-48 lg:w-64">
                        <SearchBar onSearch={(val) => val.trim() && navigate(`/search?q=${val}`)} />
                    </div>

                    {/* Ikon Kaca Pembesar khusus HP */}
                    <Button variant="ghost" size="icon" aria-label="Search" className="md:hidden">
                        <Search className="h-5 w-5" />
                    </Button>

                    {/* Notifikasi & Profil (tampil jika login) */}
                    <div className="hidden md:flex items-center gap-2">
                        <NotificationDropdown />
                        <DropdownMenu>
                            <DropdownMenuTrigger className="rounded-full outline-none cursor-pointer">
                                <Avatar className="h-8 w-8 hover:ring-2 hover:ring-primary transition-all">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=currentuser" alt="Profile" />
                                    <AvatarFallback>ME</AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1 leading-none">
                                        <p className="font-medium text-sm">Wartawan 1</p>
                                        <p className="text-xs text-muted-foreground">penulis@salatiganews.com</p>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer p-0">
                                    <Link to="/profile" className="w-full px-2 py-1.5">Profil Saya</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer p-0">
                                    <Link to="/author" className="w-full px-2 py-1.5 text-primary font-medium">Dashboard Penulis</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive" onClick={() => navigate('/login')}>
                                    Keluar
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    </div>

                    {/* Laci Hamburger (Hanya muncul di HP / md ke bawah) */}
                    <Sheet>
                        <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle Menu</span>
                        </SheetTrigger>

                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetHeader className="border-b pb-4 mb-4">
                                <SheetTitle className="text-left font-heading text-xl text-primary font-bold">
                                    SALATIGA NEWS
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col gap-2">
                                {CATEGORIES.map((category) => (
                                    <SheetClose render={<Link to={category.path} className="block px-4 py-3 text-lg font-medium rounded-md transition-colors hover:bg-muted hover:text-primary" />} key={category.path}>
                                        {category.name}
                                    </SheetClose>

                                ))}
                            </div>
                        </SheetContent>

                    </Sheet>
                </div>
            </Container>
        </header>
    )
}