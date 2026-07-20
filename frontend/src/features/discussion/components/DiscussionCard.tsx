import { MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface DiscussionType {
  id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatarUrl?: string;
  };
  repliesCount: number;
  lastActive: string;
}

interface DiscussionCardProps {
  discussion: DiscussionType;
}

export const DiscussionCard = ({ discussion }: DiscussionCardProps) => {
  return (
    <div className="flex gap-4 p-5 rounded-xl border bg-card hover:border-primary/30 transition-colors">
      <div className="flex-1 min-w-0">
        <Link to={`/discussion/${discussion.id}`} className="block mb-2">
          <h4 className="text-lg font-heading font-bold text-primary leading-tight hover:text-accent transition-colors line-clamp-2">
            {discussion.title}
          </h4>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {discussion.excerpt}
        </p>
        
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={discussion.author.avatarUrl} />
            <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-xs font-medium text-foreground">{discussion.author.name}</span>
          <span className="text-xs text-muted-foreground">&bull; {discussion.lastActive}</span>
        </div>
      </div>
      
      <div className="flex flex-col items-center justify-center bg-muted/50 rounded-lg p-3 shrink-0 min-w-[70px]">
        <MessageCircle className="h-5 w-5 text-muted-foreground mb-1" />
        <span className="font-bold text-lg leading-none">{discussion.repliesCount}</span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">Replies</span>
      </div>
    </div>
  );
};
