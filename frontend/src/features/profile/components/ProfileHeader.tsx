import { MapPin, Link as LinkIcon, Calendar } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export interface UserProfileProps {
  user: {
    name: string;
    username: string;
    avatarUrl?: string;
    bio?: string;
    location?: string;
    website?: string;
    joinedAt: string;
    stats: {
      articles: number;
      followers: number;
      following: number;
    }
  }
}

export const ProfileHeader = ({ user }: UserProfileProps) => {
  return (
    <div className="bg-card rounded-2xl border p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
        <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background shadow-md">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-heading font-bold">{user.name}</h1>
              <span className="text-muted-foreground">@{user.username}</span>
            </div>
            <div className="flex gap-2">
              <Button>Follow</Button>
              <Button variant="outline">Message</Button>
            </div>
          </div>
          
          {user.bio && (
            <p className="text-foreground/90 leading-relaxed mb-6 max-w-2xl">
              {user.bio}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6">
            {user.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {user.location}
              </div>
            )}
            {user.website && (
              <div className="flex items-center gap-1.5">
                <LinkIcon className="h-4 w-4" /> 
                <a href={user.website} className="hover:text-accent hover:underline">{user.website.replace(/^https?:\/\//, '')}</a>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> Joined {user.joinedAt}
            </div>
          </div>
          
          <div className="flex items-center gap-6 pt-6 border-t border-border/50">
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground">{user.stats.articles}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Articles</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground">{user.stats.followers}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Followers</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground">{user.stats.following}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Following</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
