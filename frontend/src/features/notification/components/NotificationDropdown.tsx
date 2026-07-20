import * as React from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const mockNotifications: Notification[] = [
  { id: "1", title: "New Article", message: "A new article in Tech was published.", time: "10 min ago", isRead: false },
  { id: "2", title: "Reply to your comment", message: "Jane Doe replied to your comment.", time: "1 hour ago", isRead: false },
  { id: "3", title: "Trending", message: "Check out the most discussed topic today.", time: "2 hours ago", isRead: true },
];

export const NotificationDropdown = () => {
  const [notifications, setNotifications] = React.useState(mockNotifications);
  
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="relative" />}>
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-destructive"></span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between p-4 border-b">
          <h4 className="font-heading font-semibold">Notifications</h4>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
            {unreadCount} New
          </span>
        </div>
        <ScrollArea className="h-[300px]">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">No notifications.</div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((notif) => (
                <div 
                  key={notif.id}
                  className={`p-4 border-b last:border-0 cursor-pointer transition-colors hover:bg-muted/50 ${!notif.isRead ? 'bg-primary/5' : ''}`}
                  onClick={() => handleMarkAsRead(notif.id)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-sm">{notif.title}</span>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{notif.message}</p>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
