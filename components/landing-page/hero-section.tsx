import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedShinyText } from "../ui/animated-shiny-text";
import { EyeIcon, RocketIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import StatCard from "./stats-card";

const LiveBadge = () => {
	return (
		<Badge
			variant="outline"
			className="px-4 py-3 mb-7 sm:py-4 text-xs sm:text-lg backdrop-blur-sm"
		>
			<span className="relative flex w-2 h-2 mr-1 ">
				<span className="animate-ping w-full h-full rounded-full bg-primary absolute inline-flex opacity-75" />
				<span className="h-2 w-2 bg-primary rounded-full relative inline-flex" />
			</span>
			<span className="text-muted-foreground font-medium">
				A growing community of people who build
			</span>
		</Badge>
	);
};

const StatsData = [
	{ icon: RocketIcon, value: "2.5k+", label: "Projects Launched" },
	{ icon: EyeIcon, value: "50k+", label: "Monthly Visitors", hasBorder: true },
	{ icon: UserIcon, value: "10k+", label: "Active Creators" },
];

const Herosection = () => {
	return (
		<section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
			<div className="wrapper">
				<div className="flex flex-col items-center justify-center text-center py-12 lg:py-27">
					<AnimatedShinyText shimmerWidth={50} className="mb-2">v1.0, First Release</AnimatedShinyText>
					<LiveBadge />
					<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-8 max-w-5xl">
						Discover what&apos;s being{" "}
						<span className="bg-gradient-to-r from-neutral-700 via-fuchsia-900 to-mist-700 bg-clip-text text-transparent font-bold">
							built
						</span>
						{/* <span className="bg-gradient-to-r from-neutral-500 via-neutral-900 to-neutral-500 dark:from-neutral-300 dark:via-white dark:to-neutral-400 bg-clip-text text-transparent font-bold">
							built
						</span> */}
						, Share what you&apos;re{" "}
						<span className="bg-gradient-to-r from-purple-600 via-blue-500 to-rose-500 bg-clip-text text-transparent font-bold">
							building
						</span>
						{/* <span className="bg-gradient-to-r from-neutral-600 via-black to-neutral-500 dark:from-neutral-300 dark:via-white dark:to-neutral-400 bg-clip-text text-transparent font-bold">
							building
						</span> */}
						.
					</h1>
					<p className="text-md sm:text-xl text-muted-foreground mb-7 max-w-2xl leading-relaxed">
						A place to share the things you’re building — from apps and AI tools
						to SaaS products and creative side projects. Discover what others
						are launching, get genuine feedback, and find your next favorite
						project.
					</p>
					<div className="flex flex-col gap-4 sm:flex-row mb-20">
						<Button
							nativeButton={false}
							render={<Link href="/explore"></Link>}
							size="lg"
							className="text-base px-8 shadow-lg"
							variant="secondary"
						>
							Explore Projects
						</Button>
						<Button
							nativeButton={false}
							render={<Link href="/submit"></Link>}
							size="lg"
							className="text-base px-8 shadow-lg"
						>
							Share Your Project
						</Button>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl w-full ">
						{StatsData.map((stat) => (
							<StatCard key={stat.label} {...stat} />
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Herosection;
