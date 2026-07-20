import { NavLink, Link } from "react-router";
import { LayoutDashboard, FileText, PenTool, Settings, LogOut, Users, Grid, MessageSquare, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const sidebarLinks = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard, exact: true },
  { name: "My Articles", path: "/dashboard/articles", icon: FileText },
  { name: "Write Article", path: "/dashboard/editor", icon: PenTool },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
];

const adminLinks = [
  { name: "Users", path: "/dashboard/users", icon: Users },
  { name: "All Articles", path: "/dashboard/all-articles", icon: FileText },
  { name: "Categories", path: "/dashboard/categories", icon: Grid },
  { name: "Comments", path: "/dashboard/comments", icon: MessageSquare },
  { name: "Reports", path: "/dashboard/reports", icon: Flag },
];

export const DashboardSidebar = () => {
  return (
    <aside className="w-64 border-r bg-muted/20 flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="p-6">
        <h2 className="font-heading font-bold text-lg tracking-tight mb-6">Author Dashboard</h2>
        <nav className="flex flex-col gap-2">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.exact}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="px-6 py-4">
        <h2 className="font-heading font-bold text-sm tracking-tight text-muted-foreground uppercase mb-4">Admin Management</h2>
        <nav className="flex flex-col gap-2">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </div>
      
      <div className="mt-auto p-6">
        <Link 
          to="/" 
          className={cn(buttonVariants({ variant: "outline", className: "w-full justify-start gap-3" }))}
        >
          <LogOut className="h-4 w-4" />
          Back to Portal
        </Link>
      </div>
    </aside>
  );
};
