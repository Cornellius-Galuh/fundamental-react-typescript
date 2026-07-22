import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageSquare, MoreHorizontal, ThumbsUp } from "lucide-react"

export interface CommentType {
    id: string
    author: {
        name: string
        avatar: string
    }
    content: string
    date: string
    likes: number
    replies?: CommentType[]
}

interface CommentItemProps {
    comment: CommentType
    isReply?: boolean
}

export function CommentItem({ comment, isReply = false }: CommentItemProps) {
    const [isReplying, setIsReplying] = useState(false)
    const [likes, setLikes] = useState(comment.likes)
    const [isLiked, setIsLiked] = useState(false)

    const handleLike = () => {
        setIsLiked(!isLiked)
        setLikes(isLiked ? likes - 1 : likes + 1)
    }

    return (
        <div className={`flex gap-4 ${isReply ? "mt-4" : "mt-6"}`}>
            <Avatar className="h-10 w-10">
                <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="bg-muted/40 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">{comment.author.name}</span>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{comment.content}</p>
                </div>
                
                {/* Aksi Komentar */}
                <div className="flex items-center gap-4 mt-2 px-2 text-xs font-medium text-muted-foreground">
                    <button 
                        onClick={handleLike} 
                        className={`flex items-center gap-1 hover:text-primary transition-colors ${isLiked ? "text-primary" : ""}`}
                    >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>{likes > 0 && likes} Suka</span>
                    </button>
                    {!isReply && (
                        <button 
                            onClick={() => setIsReplying(!isReplying)}
                            className="flex items-center gap-1 hover:text-primary transition-colors"
                        >
                            <MessageSquare className="h-3.5 w-3.5" />
                            <span>Balas</span>
                        </button>
                    )}
                    <button className="hover:text-primary transition-colors ml-auto">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>

                {/* Daftar Balasan (Nested Replies) */}
                {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-2 border-l-2 pl-4 md:pl-6 border-muted">
                        {comment.replies.map(reply => (
                            <CommentItem key={reply.id} comment={reply} isReply={true} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
