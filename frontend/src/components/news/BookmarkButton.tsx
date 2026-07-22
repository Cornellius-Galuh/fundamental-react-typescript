import { useState } from "react"
import { Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface BookmarkButtonProps {
    isBookmarked?: boolean
    onToggle?: (isBookmarked: boolean) => void
    className?: string
}

export function BookmarkButton({ isBookmarked = false, onToggle, className }: BookmarkButtonProps) {
    const [saved, setSaved] = useState(isBookmarked)

    const handleToggle = (e: React.MouseEvent) => {
        e.preventDefault() // Mencegah pindah halaman jika tombol ada di dalam Link
        const newState = !saved
        setSaved(newState)
        if (onToggle) {
            onToggle(newState)
        }
    }

    return (
        <Button 
            variant="ghost" 
            size="icon" 
            className={cn("rounded-full transition-colors", className, saved && "text-primary hover:text-primary")}
            onClick={handleToggle}
        >
            <Bookmark className="h-5 w-5" fill={saved ? "currentColor" : "none"} />
            <span className="sr-only">{saved ? "Hapus dari Tersimpan" : "Simpan Berita"}</span>
        </Button>
    )
}
