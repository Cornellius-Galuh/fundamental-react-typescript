import { Bell } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const MOCK_NOTIFICATIONS = [
    {
        id: "1",
        message: "Siti Aminah membalas komentar Anda",
        time: "10 menit yang lalu",
        isUnread: true
    },
    {
        id: "2",
        message: "Berita terbaru: Terobosan AI mengubah segalanya!",
        time: "1 jam yang lalu",
        isUnread: true
    },
    {
        id: "3",
        message: "Komentar Anda mendapatkan 10 suka",
        time: "Kemarin",
        isUnread: false
    }
]

export function NotificationDropdown() {
    const unreadCount = MOCK_NOTIFICATIONS.filter(n => n.isUnread).length

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className={buttonVariants({
                variant: "ghost", size: "icon", className: "relative cursor-pointer"
            })}>
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
                )}
                <span className="sr-only">Notifikasi</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                {/* KITA GANTI LABEL DENGAN DIV BIASA */}
                <div className="flex items-center justify-between px-2 py-2">
                    <span className="font-semibold text-sm">Notifikasi</span>
                    {unreadCount > 0 && (
                        <span className="text-xs font-normal text-muted-foreground cursor-pointer hover:text-primary">
                            Tandai semua dibaca
                        </span>
                    )}
                </div>
                <DropdownMenuSeparator />
                <div className="max-h-[300px] overflow-y-auto">
                    {MOCK_NOTIFICATIONS.length > 0 ? (
                        MOCK_NOTIFICATIONS.map(notification => (
                            <DropdownMenuItem
                                key={notification.id}
                                className={`flex flex-col items-start gap-1 p-3 cursor-pointer ${notification.isUnread ? "bg-muted/50" : ""}`}
                            >
                                <span className={`text-sm ${notification.isUnread ? "font-semibold" : ""}`}>
                                    {notification.message}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {notification.time}
                                </span>
                            </DropdownMenuItem>
                        ))
                    ) : (
                        <div className="py-8 text-center text-sm text-muted-foreground">
                            Belum ada notifikasi
                        </div>
                    )}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="w-full text-center justify-center text-sm text-primary font-medium cursor-pointer">
                    Lihat Semua Notifikasi
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
