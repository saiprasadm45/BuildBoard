import Link from "next/link";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardFooter,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { ChevronUpIcon, ChevronDownIcon, StarIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { InferSelectModel } from "drizzle-orm";
import { products } from "@/db/schema";

type Product = InferSelectModel<typeof products>
// type ProductCardProps = {
// 	product: {
// 		id: number;
// 		name: string;
// 		description: string;
// 		tags: string[];
// 		voteCount: number;
// 		isfeatured: boolean;
// 	};
// };

export default function ProductCard({ product }: ProductCardProps) {
	const hasVoted = false;
	return (
		<Link href={`/projects/${product.id}`}>
			<Card className="min-h-[180px] group hover:bg-primary-foreground/10 border-solid border-gray-400 hover:shadow-2xl transition-shadow duration-300">
				<CardHeader>
					<div className="flex items-start gap-4">
						<div className="flex-1 min-w-0">
							<div className="flex flex-col min-[360px]:flex-row min-[360px]:items-center min-[360px]:gap-4 gap-1">
								<CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
									{product.name}
								</CardTitle>
								{product.voteCount > 100  && (
									<Badge className="gap-1 bg-primary text-primary-foreground">
										{" "}
										<StarIcon className="size-5 fill-current" /> Featured
									</Badge>
								)}
							</div>
							<CardDescription>{product.description}</CardDescription>
						</div>

						<div className="flex flex-col items-center gap-1 shrink-0">
							<Button
								variant="ghost"
								size="icon-sm"
								className={cn("h-8 w-8 text-primary", hasVoted ? " bg-primary/10 hover:bg-primary/20 text-primary" : "hover:bg-primary/10 hover:text-primary")}
							>
								<ChevronUpIcon className="h-4 w-4" />
							</Button>
							<span className="text-sm font-semibold transition-colors text-foreground">{product.voteCount}</span>
							<Button
								variant="ghost"
								size="icon-sm"
								className={cn("h-8 w-8 text-primary", hasVoted ? "hover:text-destructive" : "opacity-50 cursor-not-allowed")}
							>
								<ChevronDownIcon className="h-4 w-4" />
							</Button>
						</div>
					</div>
				</CardHeader>
				<CardFooter className="bg-background/50">
					<p className="flex gap-2 items-center mt-2 flex-wrap">
						{product.tags.map((tag) => (
							<Badge key={tag} variant="secondary">
								{tag}
							</Badge>
						))}
					</p>
				</CardFooter>
			</Card>
		</Link>
	);
}
