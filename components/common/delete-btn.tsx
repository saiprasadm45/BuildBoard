"use client";

import { deleteProductAction } from "@/lib/admin/admin-actions";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";
export default function DeleteButton({
  id,
}: {
  id: number;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    startTransition(async () => {
      const result = await deleteProductAction(id);

      if (result.success) {
        alert(result.message);
        router.refresh();
      } else {
        alert(result.message);
      }
    });
  };

  return (
    <Button className="w-40"
      onClick={handleDelete}
      disabled={isPending}
    >
      {isPending ? "Deleting..." : (
      <>
        <Trash className="size-4" />
        Delete
      </>
)}
    </Button>
  );
}