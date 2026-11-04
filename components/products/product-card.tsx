import Link from "next/link";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardFooter,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { StarIcon } from "lucide-react";
import VotingButton from "./voting-button"
import { InferSelectModel } from "drizzle-orm";
import { products } from "@/db/schema";

type ProductCardProps = {
	product: InferSelectModel<typeof products>;
};

export default function ProductCard({ product }: ProductCardProps) {
	const hasVoted = false;
	const tags = product.tags ?? [];
	return (
		<Link href={`/products/${product.slug}`}>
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

							{/* Voting Button */}
							<VotingButton hasVoted={hasVoted} voteCount={product.voteCount} product_id={product.id} />
						
					</div>
				</CardHeader>
				<CardFooter className="bg-background/50">
					<p className="flex gap-2 items-center mt-2 flex-wrap">
						{tags.map((tag) => (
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
