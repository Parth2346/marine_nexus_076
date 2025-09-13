import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  variant?: "ocean" | "biodiversity" | "default";
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatCard = ({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  variant = "default",
  trend 
}: StatCardProps) => {
  return (
    <Card className={cn(
      "transition-all duration-200 hover:scale-105",
      variant === "ocean" && "border-ocean-primary shadow-ocean",
      variant === "biodiversity" && "border-biodiversity-primary shadow-biodiversity",
      variant === "default" && "shadow-subtle"
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {title}
            </p>
            <p className="text-2xl font-bold text-foreground mb-1">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </p>
            {description && (
              <p className="text-xs text-muted-foreground">
                {description}
              </p>
            )}
            {trend && (
              <div className="flex items-center mt-2 text-xs">
                <span className={cn(
                  "font-medium",
                  trend.isPositive ? "text-secondary" : "text-destructive"
                )}>
                  {trend.isPositive ? "+" : ""}{trend.value}%
                </span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            )}
          </div>
          <div className={cn(
            "flex items-center justify-center w-12 h-12 rounded-lg",
            variant === "ocean" && "bg-gradient-to-br from-ocean-primary to-ocean-secondary text-white",
            variant === "biodiversity" && "bg-gradient-to-br from-biodiversity-primary to-biodiversity-secondary text-white",
            variant === "default" && "bg-muted text-muted-foreground"
          )}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;