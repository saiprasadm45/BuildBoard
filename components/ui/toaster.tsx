"use client";

import { useToast, type ToasterToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  CheckCircle2Icon,
  XCircleIcon,
  AlertTriangleIcon,
  InfoIcon,
  XIcon,
} from "lucide-react";

const iconMap: Record<string, typeof CheckCircle2Icon> = {
  success: CheckCircle2Icon,
  destructive: XCircleIcon,
  warning: AlertTriangleIcon,
  info: InfoIcon,
  default: InfoIcon,
};

const colorMap: Record<string, string> = {
  success:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 dark:bg-emerald-500/15",
  destructive:
    "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 dark:bg-rose-500/15",
  warning:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 dark:bg-amber-500/15",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 dark:bg-sky-500/15",
  default: "border-border bg-card text-foreground",
};

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToasterToast;
  onDismiss: (id: string) => void;
}) {
  const type = toast.type || toast.variant || "default";
  const Icon = iconMap[type] || InfoIcon;
  const colors = colorMap[type] || colorMap.default;

  return (
    <div
      className={cn(
        "pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm",
        "w-full max-w-sm transition-all duration-300",
        toast.open ? "animate-slide-in-right" : "opacity-0 translate-x-2",
        colors
      )}
      role="alert"
    >
      <Icon className="size-5 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0 space-y-0.5">
        {toast.title && (
          <p className="text-sm font-semibold leading-snug">{toast.title}</p>
        )}
        {toast.description && (
          <p className="text-sm opacity-90 leading-relaxed">
            {toast.description}
          </p>
        )}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 rounded-md p-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        aria-label="Dismiss"
      >
        <XIcon className="size-3.5" />
      </button>
    </div>
  );
}

export function Toaster() {
  const { toasts, dismiss } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex flex-col-reverse gap-2 pointer-events-none max-w-sm w-full"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
      ))}
    </div>
  );
}
