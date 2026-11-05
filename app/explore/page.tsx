"use cache";
import SectionHeader from "@/components/common/section-header";
import { CompassIcon } from "lucide-react";
import ProductExplorer from "@/components/products/product-explorer";
import { getApprovedProducts } from "@/lib/products/product-select";

export default async function ExplorePage() {
	const ApprovedProducts = await getApprovedProducts();
	return (
		<div className="py-20">
			<div className="wrapper">
				<div className="mb-9">
					<SectionHeader
						title="Explore All Products"
						icon={CompassIcon}
						description="Browse and discover amazing projects from our community"
					/>
				</div>
				<ProductExplorer products={ApprovedProducts} />
			</div>
		</div>
	);
}
