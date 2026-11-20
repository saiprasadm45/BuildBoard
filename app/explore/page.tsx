"use cache";

import SectionHeader from "@/components/common/section-header";
import { CompassIcon } from "lucide-react";
import ProductExplorer from "@/components/products/product-explorer";
import { getAllProducts } from "@/lib/products/product-select";

export default async function ExplorePage() {
  const allProducts = await getAllProducts();

  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper">
        <div className="mb-8 sm:mb-10">
          <SectionHeader
            title="Explore Products"
            icon={CompassIcon}
            description="Browse, discover, and upvote innovative creations built by makers worldwide"
          />
        </div>
        <ProductExplorer products={allProducts} />
      </div>
    </div>
  );
}
