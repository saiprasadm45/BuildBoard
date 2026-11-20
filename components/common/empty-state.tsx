import { LucideIcon } from "lucide-react";

export default function EmptyState({
  message,
  icon: Icon,
}: {
  message: string;
  icon: LucideIcon;
}) {
  return (
    <div className="empty-state animate-fade-in">
      {Icon && (
        <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-muted/60 mb-4 mx-auto">
          <Icon className="size-7 text-muted-foreground/60" />
        </div>
      )}
      <p className="text-base font-medium text-muted-foreground max-w-md mx-auto leading-relaxed">
        {message}
      </p>
    </div>
  );
}
