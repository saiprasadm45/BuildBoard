"use client";

import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { approveProductAction, rejectProductAction } from "@/lib/admin/admin-actions";
import { Producttype } from "@/types";
import { useTransition } from "react";
import { toast } from "@/hooks/use-toast";

export default function AdminActions({
  status,
  productId,
}: {
  status: string;
  productId: Producttype["id"];
}) {
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      const result = await approveProductAction(productId);
      if (result.success) {
        toast.success({
          title: "Approved",
          description: result.message,
        });
      } else {
        toast.destructive({
          title: "Approval failed",
          description: result.message,
        });
      }
    });
  };

  const handleReject = () => {
    startTransition(async () => {
      const result = await rejectProductAction(productId);
      if (result.success) {
        toast.success({
          title: "Rejected",
          description: result.message,
        });
      } else {
        toast.destructive({
          title: "Rejection failed",
          description: result.message,
        });
      }
    });
  };

  if (status !== "pending") return null;

  return (
    <div className="flex items-center gap-1.5">
      <Button
        variant="default"
        size="sm"
        disabled={isPending}
        className="cursor-pointer h-8 text-xs font-semibold gap-1.5"
        onClick={handleApprove}
      >
        <CheckCircleIcon className="size-3.5" />
        Approve
      </Button>
      <Button
        variant="destructive"
        size="sm"
        disabled={isPending}
        className="cursor-pointer h-8 text-xs font-semibold gap-1.5"
        onClick={handleReject}
      >
        <XCircleIcon className="size-3.5" />
        Reject
      </Button>
    </div>
  );
}
