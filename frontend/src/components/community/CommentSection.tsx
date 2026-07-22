import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CommentItem, type CommentType } from "./CommentItem"

// Data komentar palsu (Mock Data)
const MOCK_COMMENTS: CommentType[] = [
    {
        id: "c1",
        author: {
            name: "Budi Santoso",
            avatar: "https://i.pravatar.cc/150?u=budi"
        },
        content: "Berita yang sangat informatif! Semoga ke depannya industri teknologi di Indonesia semakin maju dengan adanya inovasi seperti ini.",
        date: "2 jam yang lalu",
        likes: 12,
        replies: [
            {
                id: "r1",
                author: {
                    name: "Siti Aminah",
                    avatar: "https://i.pravatar.cc/150?u=siti"
                },
                content: "Setuju sekali, Mas Budi. Kita butuh lebih banyak dukungan dari pemerintah juga.",
                date: "1 jam yang lalu",
                likes: 3
            }
        ]
    },
    {
        id: "c2",
        author: {
            name: "Agus Pratama",
            avatar: "https://i.pravatar.cc/150?u=agus"
        },
        content: "Wah, saya baru tahu ada teknologi seperti ini. Kira-kira kapan ya mulai diimplementasikan secara massal?",
        date: "5 jam yang lalu",
        likes: 5
    }
]

export function CommentSection() {
    const [commentText, setCommentText] = useState("")

    return (
        <div className="mt-12 border-t pt-8">
            <h3 className="text-2xl font-heading font-bold mb-6">
                Komentar ({MOCK_COMMENTS.length + (MOCK_COMMENTS[0].replies?.length || 0)})
            </h3>

            {/* Form Tambah Komentar */}
            <div className="flex gap-4 mb-10">
                <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage src="https://i.pravatar.cc/150?u=guest" alt="Guest" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                    <Textarea 
                        placeholder="Tuliskan pendapat Anda di sini..." 
                        className="resize-none min-h-[100px]"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                    />
                    <div className="flex justify-end">
                        <Button disabled={!commentText.trim()}>
                            Kirim Komentar
                        </Button>
                    </div>
                </div>
            </div>

            {/* Daftar Komentar */}
            <div className="space-y-6">
                {MOCK_COMMENTS.map(comment => (
                    <CommentItem key={comment.id} comment={comment} />
                ))}
            </div>
        </div>
    )
}
