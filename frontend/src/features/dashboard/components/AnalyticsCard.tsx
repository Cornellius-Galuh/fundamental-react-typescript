import { type LucideIcon } from "lucide-react";

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  isPositive?: boolean;
}

export const AnalyticsCard = ({ title, value, icon: Icon, trend, isPositive = true }: AnalyticsCardProps) => {
  return (
    <div className="p-6 rounded-xl border bg-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="p-2 bg-muted rounded-md">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="flex items-end gap-2">
        <div className="text-3xl font-heading font-bold text-foreground">{value}</div>
        {trend && (
          <span className={`text-xs font-medium mb-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? '+' : ''}{trend}
          </span>
        )}
      </div>
    </div>
  );
};
