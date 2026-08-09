import Herosection from "@/components/landing-page/hero-section";
import FeatureCards from "@/components/landing-page/feature-cards";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import RecentlyLaunchedProducts from "@/components/landing-page/recently-launched-products";

export default function Home() {
	return (
		<>
			<Herosection />
			<FeatureCards />
			<RecentlyLaunchedProducts />
		</>
	);
}
