import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  value: string;
  label: string;
  hasBorder?: boolean;
};

export default function StatCard({
  icon: Icon,
  value,
  label,
  hasBorder,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 py-2",
        hasBorder && "sm:border-x sm:border-border/50"
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="size-4 text-primary" />
        <span className="text-2xl sm:text-3xl font-bold tracking-tight">
          {value}
        </span>
      </div>
      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
