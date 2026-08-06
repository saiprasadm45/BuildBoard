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
    <div className={cn("space-y-2", hasBorder && "sm:border-x sm:border-border/50  ")}>
      <div className="flex items-center justify-center gap-2">
        <Icon className="size-5 text-primary" />
        <p className="text-2xl sm:text-3xl font-bold ">{value}</p>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
