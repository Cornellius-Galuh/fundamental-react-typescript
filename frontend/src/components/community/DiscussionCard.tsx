import { MessageCircle, ThumbsUp, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Link } from "react-router-dom"

export interface DiscussionCardProps {
    id: string
    title: string
    author: {
        name: string
        avatar: string
    }
    commentCount: number
    likesCount: number
    timeAgo: string
}

export function DiscussionCard({ id, title, author, commentCount, likesCount, timeAgo }: DiscussionCardProps) {
    return (
        <Card className="hover:border-primary/50 transition-colors group">
            <Link to={`/discussion/${id}`} className="block h-full">
                <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                            Sedang Hangat
                        </span>
                    </div>
                    <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={author.avatar} alt={author.name} />
                                <AvatarFallback className="text-[10px]">{author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground truncate max-w-[100px] sm:max-w-[150px]">
                                {author.name}
                            </span>
                            <span className="text-xs text-muted-foreground hidden sm:inline-block">
                                &bull; {timeAgo}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                            <div className="flex items-center gap-1">
                                <ThumbsUp className="h-3.5 w-3.5" />
                                <span>{likesCount}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>{commentCount}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Link>
        </Card>
    )
}
