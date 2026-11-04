"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { downvoteButton, upvoteButton } from "@/lib/products/server-actions";
import { useOptimistic, useTransition } from "react";
export default function VotingButton({
	hasVoted,
	voteCount : initialVoteCount,
	product_id,
}: {
	hasVoted?: boolean;
	voteCount: number;
	product_id: number;
}) {

	const [optimisticVoteCount, setOptimisticVoteCount] = useOptimistic(initialVoteCount, (currentCount, change: number) => currentCount + change);

	const [ispending, startTransition] = useTransition();


	const handleupVote = async () => {
	
		startTransition(async()=>{
		setOptimisticVoteCount(1);
				const result = await upvoteButton(product_id);
		console.log(result);
		})

	};
	const handledownVote = async () => {
		
		startTransition(async()=>{
		setOptimisticVoteCount(-1);
				const result = await downvoteButton(product_id);
		console.log(result);
		})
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
				disabled={ispending}
				onClick={handleupVote}
				variant="ghost"
				size="icon-sm"
				className={cn(
					"h-8 w-8 text-primary",
					hasVoted
						? " cursor-pointer bg-primary/10 hover:bg-primary/20 text-primary"
						: "hover:bg-primary/10 hover:text-primary",
				)}
			>
				<ChevronUpIcon className="h-4 w-4" />
			</Button>
			<span className="text-sm font-semibold transition-colors text-foreground">
				{optimisticVoteCount}
			</span>
			<Button
				disabled={ispending}
				onClick={handledownVote}
				variant="ghost"
				size="icon-sm"
				className={cn(
					"h-8 w-8 text-primary",
					hasVoted ? "cursor-pointer hover:text-destructive" : "opacity-50 cursor-not-allowed",
				)}
			>
				<ChevronDownIcon className="h-4 w-4" />
			</Button>
		</div>
	);
}
