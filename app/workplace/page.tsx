import SectionHeader from "@/components/common/section-header";
import { auth } from "@clerk/nextjs/server";
import { BriefcaseIcon, InboxIcon } from "lucide-react";
import { redirect } from "next/navigation";
import { getUserProducts } from "@/lib/products/workplace-actions";
import StatsCard from "@/components/admin/stats-card";
import EmptyState from "@/components/common/empty-state";
import WorkplaceProjectCard from "@/components/workplace/workplace-project-card";

export default async function WorkplacePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const userProducts = await getUserProducts();

  const approvedProducts = userProducts.filter(
    (p) => p.status === "approved"
  );
  const pendingProducts = userProducts.filter(
    (p) => p.status === "pending"
  );
  const rejectedProducts = userProducts.filter(
    (p) => p.status === "rejected"
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper space-y-10">
        <SectionHeader
          title="My Workplace"
          description="Manage your submitted projects, track their status, and resubmit rejected ones"
          icon={BriefcaseIcon}
        />

        <StatsCard
          all={userProducts.length}
          approved={approvedProducts.length}
          pending={pendingProducts.length}
          rejected={rejectedProducts.length}
        />

        {/* All User Projects */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Your Projects
          </h2>

          <div className="space-y-3">
            {userProducts.length === 0 ? (
              <EmptyState
                message="You haven't submitted any projects yet. Start by submitting your first project!"
                icon={InboxIcon}
              />
            ) : (
              userProducts.map((product) => (
                <WorkplaceProjectCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
