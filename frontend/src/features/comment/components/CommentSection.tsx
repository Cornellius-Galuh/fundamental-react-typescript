import * as React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CommentItem, type CommentType } from "./CommentItem";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CommentSectionProps {
  comments: CommentType[];
  articleId: string;
}

export const CommentSection = ({ comments, articleId }: CommentSectionProps) => {
  const [commentText, setCommentText] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    // Optimistic / mock submission
    console.log(`Submitting comment on article ${articleId}: ${commentText}`);
    setCommentText("");
  };

  return (
    <section className="py-8 border-t">
      <h3 className="text-2xl font-heading font-bold mb-8">
        Comments ({comments.reduce((acc, curr) => acc + 1 + (curr.replies?.length || 0), 0)})
      </h3>
      
      {/* Input Area */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-10">
        <Avatar className="h-10 w-10 shrink-0">
          <AvatarImage src="https://i.pravatar.cc/150?u=currentUser" />
          <AvatarFallback>Me</AvatarFallback>
        </Avatar>
        <div className="flex-1 flex flex-col gap-3">
          <textarea
            className="w-full min-h-[100px] p-4 bg-muted/30 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none text-sm placeholder:text-muted-foreground"
            placeholder="What are your thoughts?"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={!commentText.trim()} className="gap-2">
              Post Comment <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </form>

      {/* Comment List */}
      <div className="flex flex-col gap-2">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
        {comments.length === 0 && (
          <p className="text-center text-muted-foreground py-8">Be the first to share your thoughts!</p>
        )}
      </div>
    </section>
  );
};
