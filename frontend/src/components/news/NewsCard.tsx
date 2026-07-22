import { Link } from "react-router-dom"
import { Clock } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { cn } from "@/lib/utils"

export interface NewsCardProps {
    id: string
    title: string
    excerpt: string
    category: string
    imageUrl: string
    date: string
    variant?: "large" | "medium" | "small"
    className?: string
}

export function NewsCard({
    id,
    title,
    excerpt,
    category,
    imageUrl,
    date,
    variant = "medium", // 'medium' adalah variasi standar (bawaan) jika kita tidak menyetelnya
    className,
}: NewsCardProps) {

    // --- VARIASI SMALL (Gambar di kiri, Teks di kanan) ---
    if (variant === "small") {
        return (
            <Link to={`/news/${id}`} className={cn("group flex gap-4 items-center", className)}>
                {/* Kotak gambar berukuran kecil (w-24 = 96px) */}
                <div className="w-24 h-24 shrink-0 overflow-hidden rounded-md">
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <Badge variant="secondary" className="w-fit text-[10px] px-1.5 py-0">
                        {category}
                    </Badge>
                    <h3 className="font-heading font-semibold text-sm line-clamp-2 group-hover:underline underline-offset-4 decoration-2">
                        {title}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-xs mt-1">
                        <Clock className="mr-1 h-3 w-3" />
                        {date}
                    </div>
                </div>
            </Link>
        )
    }

    // --- VARIASI LARGE & MEDIUM (Gambar besar di atas, Teks di bawah) ---
    return (
        <Link to={`/news/${id}`} className={cn("group block h-full", className)}>
            <Card className="overflow-hidden p-0 h-full hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                    {/* AspectRatio akan menjaga gambar Hero memanjang (16:7), dan Grid biasa (16:9) */}
                    <AspectRatio ratio={variant === "large" ? 16 / 7 : 16 / 9}>
                        <img
                            src={imageUrl}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </AspectRatio>
                </div>
                <CardContent className="p-5">
                    <Badge className="mb-3">{category}</Badge>
                    <h3
                        className={cn(
                            "font-heading font-bold group-hover:underline underline-offset-4 decoration-2 mb-2",
                            variant === "large" ? "text-2xl md:text-4xl" : "text-xl line-clamp-2"
                        )}
                    >
                        {title}
                    </h3>
                    <p className={cn("text-muted-foreground mb-4", variant === "large" ? "text-lg line-clamp-3" : "line-clamp-2")}>
                        {excerpt}
                    </p>
                    <div className="flex items-center text-muted-foreground text-sm font-medium">
                        <Clock className="mr-2 h-4 w-4" />
                        {date}
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
