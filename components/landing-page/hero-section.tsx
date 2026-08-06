import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
				Join thousands of creators sharing their work
			</span>
		</Badge>
	);
};

const StatsData = [
	{ icon: RocketIcon, value: "2.5k+", label: "Projects Launched" },
	{ icon: UserIcon, value: "10k+", label: "Active Creators", hasBorder: true },
	{ icon: EyeIcon, value: "50k+", label: "Monthly Visitors" },
];

const Herosection = () => {
	return (
		<section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
			<div className="wrapper">
				<div className="flex flex-col items-center justify-center text-center py-12 lg:py-24">
					<LiveBadge />
					<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-8 max-w-5xl">
						Share What You&apos;ve <span className="text-mauve-600">Built</span>, Discover What&apos;s Launching
					</h1>
					<p className="text-md sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
						A community platform for creators to showcase their apps, AI tools,
						SaaS products, and creative projects. Authentic launches, real
						builders, genuine feedback.
					</p>
					<div className="flex flex-col gap-4 sm:flex-row mb-20">
						<Button
							nativeButton={false}
							render={<Link href="/submit"></Link>}
							size="lg"
							className="text-base px-8 shadow-lg"
						>
							Share Your Project
						</Button>
						<Button
							nativeButton={false}
							render={<Link href="/projects"></Link>}
							size="lg"
							className="text-base px-8 shadow-lg"
							variant="secondary"
						>
							Explore Projects
						</Button>
					</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl w-full ">
            {StatsData.map((stat)=>(
            <StatCard key={stat.label} {...stat} />
          ))}
          </div>
				</div>
			</div>
		</section>
	);
};

export default Herosection;
