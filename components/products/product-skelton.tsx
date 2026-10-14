import {Skeleton} from "@/components/ui/skeleton";
import { recentlyLaunchedProducts } from "@/lib/products/product-select";


export default function ProductSkeleton() {
    return (
       <section className="py-20">
            <div className="wrapper space-y-12">
            <div className="mb-2">
                {/* <Skeleton className="h-6 w-1/4 mb-4" /> */}
                <Skeleton className="h-6 w-1/2 mb-4" />
                <Skeleton className="h-6 w-1/3 mb-4" />
            </div>

            <div className="grid-wrapper">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="border rounded-lg p-6 min-h-[200px]">
                        <Skeleton className="h-6 w-3/4 mb-3" />
                        <div className="flex gap-4">
                            <Skeleton className="h-30 w-3/2 mb-4" />
                            <Skeleton className="h-20 w-1/2 mb-4" />
                        </div>
                        <Skeleton className="h-4 w-2/2 mb-2" />
                        {/* <Skeleton className="h-4 w-1/3" /> */}
                    </div>
                ))}
            </div>

{/* 
            {RecentlyLaunchedProduct.length > 0 ? (  <div className="grid-wrapper">
                        {RecentlyLaunchedProduct.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>) : <EmptyState message="No products launched in the last week, Please Check back soon for new launches" icon={Calendar1Icon} />} */}
        </div>

        </section>
    )
}