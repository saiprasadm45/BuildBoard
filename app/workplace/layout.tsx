import { Suspense } from "react";
import WorkplaceSkeleton from "@/components/workplace/workplace-skeleton";

export default function WorkplaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Suspense fallback={<WorkplaceSkeleton />}>{children}</Suspense>
    </div>
  );
}
