import Herosection from "@/components/landing-page/hero-section";
import FeatureCards from "@/components/landing-page/feature-cards";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import RecentlyLaunchedProducts from "@/components/landing-page/recently-launched-products";
import { Suspense } from "react";
import ProductSkeleton from "@/components/products/product-skelton";

export default function Home() {
	return (
		<>
			<Herosection />
			<FeatureCards />
			
			{/* <Suspense fallback={<span>recently launched product loading.....</span>}>
				<RecentlyLaunchedProducts />
			</Suspense> */}

			<Suspense fallback={<ProductSkeleton />}>
				<RecentlyLaunchedProducts />
			</Suspense>
		</>
	);
}
