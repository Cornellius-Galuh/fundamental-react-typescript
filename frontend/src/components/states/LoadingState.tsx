import { Loader2 } from "lucide-react"

interface LoadingStateProps {
    message?: string
}

export function LoadingState({ message = "Memuat berita terbaru..." }: LoadingStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
            <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
            <h3 className="text-lg font-heading font-semibold text-foreground">
                {message}
            </h3>
            <p className="text-muted-foreground text-sm mt-2 max-w-sm">
                Tunggu sebentar, kami sedang menyiapkan artikel terbaik untuk Anda.
            </p>
        </div>
    )
}
