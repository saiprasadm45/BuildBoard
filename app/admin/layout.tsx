import { Suspense } from "react";
import AdminSkeleton from "@/components/admin/admin-skeleton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Suspense fallback={<AdminSkeleton />}>{children}</Suspense>
    </div>
  );
}
