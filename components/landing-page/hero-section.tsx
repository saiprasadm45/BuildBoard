import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, EyeIcon, RocketIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import StatCard from "./stats-card";

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="px-3 py-3 mb-6 text-xs font-medium backdrop-blur-sm border-primary/20 bg-primary/5"
    >
      <span className="relative flex size-1.5 mr-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
      </span>
      <span className="text-sm md:text-sm text-muted-foreground">
        A growing community of Projects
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
    <section className="min-h-dvh relative overflow-hidden">
      {/* Subtle decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="wrapper">
        <div className="flex flex-col items-center justify-center text-center py-16 sm:py-20 lg:py-28">
          <LiveBadge />

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-10 max-w-4xl text-balance animate-fade-in-up">
            Discover what&apos;s being{" "}
            <span className="text-primary">built</span>,
            <br className="hidden sm:block" />
            {" "}share what you&apos;re{" "}
            <span className="text-accent">building</span>.
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            A place for builders to share apps, AI tools, SaaS products, and
            creative side projects. Get discovered, receive genuine feedback, and
            find your next favorite project.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-21 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <Button
              nativeButton={false}
              render={<Link href="/explore"></Link>}
              size="lg"
              className="text-sm px-5 h-10"
              variant="outline"
            >
              Explore Projects
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/submit"></Link>}
              size="lg"
              className="text-sm px-5 h-10"
            >
              Share Your Project
              <ArrowRightIcon className="size-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 max-w-lg sm:max-w-xl w-full animate-fade-in-up" style={{ animationDelay: "300ms" }}>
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
