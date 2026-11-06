import SectionHeader from "@/components/common/section-header";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ShieldIcon } from "lucide-react";
import { redirect } from "next/navigation";
import { cn } from "cn";
import { getAllProducts } from "@/lib/products/product-select";
import StatsCard from "@/components/admin/stats-card";
import EmptyState from "@/components/common/empty-state";
import AdminProductCard from "@/components/admin/admin-product-card";
import { InboxIcon } from "lucide-react";

export default async function AdminPage() {
	const { userId } = await auth();

	if (!userId) {
		redirect("/sign-in");
	}

	const Response = await clerkClient();
	const User = await Response.users.getUser(userId!);

	const metadata = User.publicMetadata;
	const isAdmin = metadata?.isAdmin ?? "false";

	if (!isAdmin) {
		redirect("/");
	}

	const Allproducts = await getAllProducts();

	const approvedProducts = Allproducts.filter(
		(product) => product.status === "approved",
	);

	const pendingProducts = Allproducts.filter(
		(product) => product.status === "pending",
	);
    console.log('this is pending')
    console.log(pendingProducts)
    console.log('this is all')
    console.log(Allproducts)
       console.log('this is appro')
    console.log(approvedProducts)


	const rejectedProducts = Allproducts.filter(
		(product) => product.status === "rejected",
	);

	// console.log(User);

	return (
		<div className="py-20">
			<div className="wrapper">
				<div className="mb-12">
					<SectionHeader
						title="Product Admin"
						description="Review and manage submitted products"
						icon={ShieldIcon}
					/>
				</div>
				<StatsCard
					approved={approvedProducts.length}
					pending={pendingProducts.length}
					rejected={rejectedProducts.length}
					all={Allproducts.length}
				/>

				<section className="my-12">
					<div className="section-header-with-count">
						<h2 className="text-2xl font-bold">
							Pending Products ({pendingProducts.length})
						</h2>
					</div>
					<div className="space-y-4">
						{pendingProducts.length === 0 && (
							<EmptyState
								message="No pending products to review"
								icon={InboxIcon}
							/>
						)}
						{pendingProducts.map((product) => (
							<AdminProductCard key={product.id} product={product} />
						))}
					</div>
				</section>

				<section className="my-12">
					<div className="section-header-with-count">
						<h2 className="text-2xl font-bold">All Products ({Allproducts.length})</h2>
					</div>
					<div className="space-y-4">
						{Allproducts.map((product) => (
							<AdminProductCard key={product.id} product={product} />
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
