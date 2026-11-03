"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { downvoteButton, upvoteButton } from "@/lib/products/server-actions";
export default function VotingButton({
	hasVoted,
	voteCount,
	product_id,
}: {
	hasVoted: boolean;
	voteCount: number;
	product_id: number;
}) {
	const handleupVote = async () => {
		await upvoteButton(product_id);
	};
	const handledownVote = async () => {
		await downvoteButton(product_id);
	};
	return (
		<div
			className="flex flex-col items-center gap-1 shrink-0"
			onClick={(e) => {
				e.preventDefault();
				e.stopPropagation();
			}}
		>
			<Button
				onClick={handleupVote}
				variant="ghost"
				size="icon-sm"
				className={cn(
					"h-8 w-8 text-primary",
					hasVoted
						? " bg-primary/10 hover:bg-primary/20 text-primary"
						: "hover:bg-primary/10 hover:text-primary",
				)}
			>
				<ChevronUpIcon className="h-4 w-4" />
			</Button>
			<span className="text-sm font-semibold transition-colors text-foreground">
				{voteCount}
			</span>
			<Button
				onClick={handledownVote}
				variant="ghost"
				size="icon-sm"
				className={cn(
					"h-8 w-8 text-primary",
					hasVoted ? "hover:text-destructive" : "opacity-50 cursor-not-allowed",
				)}
			>
				<ChevronDownIcon className="h-4 w-4" />
			</Button>
		</div>
	);
}
