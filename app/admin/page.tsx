import SectionHeader from "@/components/common/section-header";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ShieldIcon } from "lucide-react";
import { redirect } from "next/navigation";
import { getAllProducts } from "@/lib/products/product-select";
import StatsCard from "@/components/admin/stats-card";
import EmptyState from "@/components/common/empty-state";
import AdminProductCard from "@/components/admin/admin-product-card";
import { InboxIcon, AlertCircleIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const isAdmin = user.publicMetadata?.isAdmin === true;

  if (!isAdmin) {
    redirect("/");
  }

  const allProducts = await getAllProducts();

  const approvedProducts = allProducts.filter(
    (product) => product.status === "approved"
  );

  const pendingProducts = allProducts.filter(
    (product) => product.status === "pending"
  );

  const rejectedProducts = allProducts.filter(
    (product) => product.status === "rejected"
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper space-y-10">
        <SectionHeader
          title="Product Administration"
          description="Review submissions, manage listings, and curate community content"
          icon={ShieldIcon}
        />

        <StatsCard
          approved={approvedProducts.length}
          pending={pendingProducts.length}
          rejected={rejectedProducts.length}
          all={allProducts.length}
        />

        {/* Pending Products Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Pending Reviews
              </h2>
              <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 text-sm">
                {pendingProducts.length}
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            {pendingProducts.length === 0 ? (
              <EmptyState
                message="All caught up! No pending submissions need review right now."
                icon={InboxIcon}
              />
            ) : (
              pendingProducts.map((product) => (
                <AdminProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        {/* All Products Section */}
        <section className="space-y-4 pt-4 border-t border-border/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                All Submissions
              </h2>
              <Badge variant="secondary" className="text-xs">
                {allProducts.length}
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            {allProducts.length === 0 ? (
              <EmptyState
                message="No products found in the database."
                icon={InboxIcon}
              />
            ) : (
              allProducts.map((product) => (
                <AdminProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
