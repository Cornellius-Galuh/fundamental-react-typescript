import * as React from "react";
import { ThumbsUp, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export interface CommentType {
  id: string;
  author: {
    name: string;
    avatarUrl?: string;
  };
  content: string;
  createdAt: string;
  likes: number;
  replies?: CommentType[];
}

interface CommentItemProps {
  comment: CommentType;
  isReply?: boolean;
}

export const CommentItem = ({ comment, isReply = false }: CommentItemProps) => {
  const [likes, setLikes] = React.useState(comment.likes);
  const [isLiked, setIsLiked] = React.useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  const formattedDate = new Date(comment.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });

  return (
    <div className={`flex gap-4 ${isReply ? "ml-12 mt-4" : "mt-6"}`}>
      <Avatar className="h-10 w-10 shrink-0">
        <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
        <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1">
        <div className="bg-muted/40 p-4 rounded-xl rounded-tl-none border border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-foreground">{comment.author.name}</span>
            <span className="text-xs text-muted-foreground">{formattedDate}</span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
            {comment.content}
          </p>
        </div>
        
        <div className="flex items-center gap-2 mt-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`h-8 px-2 text-xs gap-1.5 ${isLiked ? "text-primary" : "text-muted-foreground"}`}
            onClick={handleLike}
          >
            <ThumbsUp className={`h-3.5 w-3.5 ${isLiked ? "fill-primary" : ""}`} />
            {likes}
          </Button>
          {!isReply && (
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs gap-1.5 text-muted-foreground">
              <MessageSquare className="h-3.5 w-3.5" />
              Reply
            </Button>
          )}
        </div>

        {/* Render nested replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2 flex flex-col gap-2 relative before:content-[''] before:absolute before:left-[-32px] before:top-4 before:bottom-4 before:w-px before:bg-border/60">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
