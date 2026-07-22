import { Newspaper } from "lucide-react"

interface EmptyStateProps {
    title?: string
    message?: string
}

export function EmptyState({
    title = "Belum Ada Berita",
    message = "Saat ini belum ada berita yang tersedia untuk kategori ini. Silakan periksa kembali nanti."
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
            <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <Newspaper className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground">
                {title}
            </h3>
            <p className="text-muted-foreground text-sm mt-2 max-w-sm">
                {message}
            </p>
        </div>
    )
}
