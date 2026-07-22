import * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
    onSearch?: (value: string) => void
}

export function SearchBar({ className, onSearch, ...props }: SearchBarProps) {
    const [query, setQuery] = React.useState("")

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault() // Mencegah halaman termuat ulang (refresh) secara bawaan
        if (onSearch) {
            onSearch(query)
        }
    }

    return (
        <form
            onSubmit={handleSearch}
            className={cn("relative flex w-full max-w-sm items-center", className)}
        >
            <Input
                type="search"
                placeholder="Cari berita..."
                className="pr-10" // Memberi ruang di sebelah kanan agar teks tidak tertimpa ikon kaca pembesar
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                {...props}
            />
            <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
                <Search className="h-4 w-4" />
                <span className="sr-only">Search</span>
            </Button>
        </form>
    )
}
