import { cn } from "@/lib/utils";
import { CheckCircle2Icon, ClockIcon, LayersIcon, XCircleIcon } from "lucide-react";

export default function StatsCard({
  all,
  approved,
  pending,
  rejected,
}: {
  all: number;
  approved: number;
  pending: number;
  rejected: number;
}) {
  const stats = [
    {
      label: "Total Submissions",
      count: all,
      icon: LayersIcon,
      color: "text-foreground",
      bg: "bg-surface/60 border-border/70",
    },
    {
      label: "Pending Review",
      count: pending,
      icon: ClockIcon,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-500/5 border-amber-500/20",
    },
    {
      label: "Approved",
      count: approved,
      icon: CheckCircle2Icon,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-500/5 border-emerald-500/20",
    },
    {
      label: "Rejected",
      count: rejected,
      icon: XCircleIcon,
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-500/5 border-rose-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, count, icon: Icon, color, bg }) => (
        <div
          className={cn("rounded-xl border p-4.5 space-y-2 transition-all", bg)}
          key={label}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <Icon className={cn("size-5", color)} />
          </div>
          <p className={cn("text-3xl sm:text-3xl font-bold tracking-tight", color)}>
            {count}
          </p>
        </div>
      ))}
    </div>
  );
}
