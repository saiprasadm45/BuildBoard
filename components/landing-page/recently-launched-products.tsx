import { Calendar1Icon, RocketIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import ProductCard from "../products/product-card";
import EmptyState from "../common/empty-state";
import { recentlyLaunchedProducts } from "@/lib/products/product-select";

export default async function RecentlyLaunchedProducts() {
  const RecentlyLaunchedProduct = await recentlyLaunchedProducts();

  return (
    <section className="page-section">
      <div className="wrapper space-y-8">
        <SectionHeader
          title="Recently Launched"
          icon={RocketIcon}
          description="Discover the latest products from our community"
        />
        {RecentlyLaunchedProduct.length > 0 ? (
          <div className="grid-wrapper stagger-children">
            {RecentlyLaunchedProduct.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            message="No products launched in the last week. Check back soon for new launches!"
            icon={Calendar1Icon}
          />
        )}
      </div>
    </section>
  );
}
