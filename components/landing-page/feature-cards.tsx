import SectionHeader from "../common/section-header";
import { StarIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getfeatureProducts } from "@/lib/products/product-select";

async function FeatureCards() {
  "use cache";
  const featureProducts = await getfeatureProducts();

  return (
    <section className="page-section border-t border-border/40 bg-surface/30">
      <div className="wrapper">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
          <SectionHeader
            title="Featured Today"
            icon={StarIcon}
            description="Top picks from our community this week"
          />
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link href="/explore"></Link>}
            className="hidden sm:inline-flex text-muted-foreground hover:text-foreground shrink-0 self-start sm:self-auto"
            size="lg"
          >
            View all
            <ArrowRightIcon className="size-3.5 ml-1" />
          </Button>
        </div>
        <div className="grid-wrapper stagger-children">
          {featureProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCards;
