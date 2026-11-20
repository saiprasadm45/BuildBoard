"use client";

import { deleteProductAction } from "@/lib/admin/admin-actions";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "../ui/button";
import { Trash2Icon, Loader2Icon } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function DeleteButton({
  id,
}: {
  id: number;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!confirm("Are you sure you want to permanently delete this product?")) {
      return;
    }

    startTransition(async () => {
      const result = await deleteProductAction(id);
      if (result.success) {
        toast.success({
          title: "Deleted",
          description: result.message,
        });
        router.refresh();
      } else {
        toast.destructive({
          title: "Delete failed",
          description: result.message,
        });
      }
    });
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
      className="cursor-pointer h-8 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/30 hover:bg-destructive/10 transition-colors gap-1.5"
    >
      {isPending ? (
        <Loader2Icon className="size-3.5 animate-spin" />
      ) : (
        <Trash2Icon className="size-3.5" />
      )}
      Delete
    </Button>
  );
}
