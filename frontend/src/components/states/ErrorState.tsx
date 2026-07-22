import { AlertTriangle, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
    title?: string
    message?: string
    onRetry?: () => void
}

export function ErrorState({
    title = "Terjadi Kesalahan",
    message = "Maaf, kami tidak dapat memuat data saat ini. Silakan periksa koneksi Anda atau coba beberapa saat lagi.",
    onRetry
}: ErrorStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
            {/* Lingkaran background menggunakan warna merah (destructive) yang ditransparansikan */}
            <div className="h-20 w-20 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>

            <h3 className="text-xl font-heading font-semibold text-foreground">
                {title}
            </h3>

            <p className="text-muted-foreground text-sm mt-2 max-w-sm mb-6">
                {message}
            </p>

            {/* Jika tombol 'Coba Lagi' disediakan fungsinya, maka tampilkan tombolnya */}
            {onRetry && (
                <Button onClick={onRetry} variant="outline" className="gap-2">
                    <RefreshCcw className="h-4 w-4" />
                    Coba Lagi
                </Button>
            )}
        </div>
    )
}
