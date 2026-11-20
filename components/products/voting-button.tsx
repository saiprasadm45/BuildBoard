"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { voteOnProduct, getUserVoteAction } from "@/lib/products/server-actions";
import { useEffect, useState, useTransition } from "react";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@clerk/nextjs";

export default function VotingButton({
  hasVoted,
  initialVote,
  voteCount: initialVoteCount,
  product_id,
  variant = "compact",
  isAuthenticated: propAuth,
}: {
  hasVoted?: boolean;
  initialVote?: "up" | "down" | null;
  voteCount: number;
  product_id: number;
  variant?: "compact" | "full";
  isAuthenticated?: boolean;
}) {
  const { isSignedIn } = useAuth();
  const isAuthenticated = propAuth !== undefined ? propAuth : Boolean(isSignedIn);

  const [voteCount, setVoteCount] = useState(initialVoteCount);
  const [currentVote, setCurrentVote] = useState<"up" | "down" | null>(
    initialVote !== undefined ? initialVote : hasVoted ? "up" : null
  );
  const [isPending, startTransition] = useTransition();

  // If initialVote wasn't passed directly, fetch it when the user is signed in
  useEffect(() => {
    if (initialVote === undefined && isSignedIn) {
      getUserVoteAction(product_id).then((v) => {
        if (v) setCurrentVote(v);
      });
    }
  }, [product_id, isSignedIn, initialVote]);

  const handleVote = (target: "up" | "down") => {
    if (!isAuthenticated) {
      toast.info({
        title: "Sign in required",
        description: "Please sign in to vote on projects.",
      });
      return;
    }

    if (currentVote === target) {
      toast.info({
        title: "Already voted",
        description: `You have already ${target}voted this project.`,
      });
      return;
    }

    // Calculate optimistic delta
    let delta = 0;
    if (currentVote === null) {
      delta = target === "up" ? 1 : -1;
    } else {
      // Switching votes (up -> down is -2, down -> up is +2)
      delta = target === "up" ? 2 : -2;
    }

    const previousCount = voteCount;
    const previousVote = currentVote;

    // Apply optimistic updates
    setVoteCount((prev) => Math.max(0, prev + delta));
    setCurrentVote(target);

    startTransition(async () => {
      const result = await voteOnProduct(product_id, target);
      if (result.success) {
        toast.success({
          title: target === "up" ? "Upvoted!" : "Downvoted!",
          description: result.message,
        });
        if (result.userVote) {
          setCurrentVote(result.userVote);
        }
      } else {
        // Revert on failure
        setVoteCount(previousCount);
        setCurrentVote(previousVote);
        toast.destructive({
          title: "Vote failed",
          description: result.message || "Failed to record your vote.",
        });
      }
    });
  };

  if (variant === "full") {
    return (
      <div
        className="flex items-center justify-center gap-3 p-3 rounded-xl border border-border/80 bg-surface/60"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <Button
          disabled={isPending || currentVote === "up"}
          onClick={() => handleVote("up")}
          variant="outline"
          size="default"
          className={cn(
            "flex-1 gap-2 cursor-pointer transition-all duration-150 h-10 font-semibold",
            currentVote === "up"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 border-primary"
              : "hover:bg-primary/10 hover:text-primary hover:border-primary/40",
            currentVote === "up" && "cursor-default opacity-100"
          )}
          title={currentVote === "up" ? "Upvoted by you" : "Upvote"}
        >
          <ChevronUpIcon className={cn("size-4", isPending && "animate-bounce")} />
          <span>
            {currentVote === "up" ? "Upvoted" : "Upvote"} ({voteCount})
          </span>
        </Button>

        <Button
          disabled={isPending || currentVote === "down"}
          onClick={() => handleVote("down")}
          variant="ghost"
          size="icon"
          className={cn(
            "size-10 cursor-pointer shrink-0 transition-all",
            currentVote === "down"
              ? "bg-destructive/15 text-destructive border border-destructive/30"
              : "text-muted-foreground hover:text-destructive hover:bg-destructive/10",
            currentVote === "down" && "cursor-default opacity-100"
          )}
          title={currentVote === "down" ? "Downvoted by you" : "Downvote"}
        >
          <ChevronDownIcon className="size-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border bg-surface/40 p-1 w-11 transition-all duration-150",
        currentVote === "up" && "border-primary/50 bg-primary/5",
        currentVote === "down" && "border-destructive/40 bg-destructive/5",
        !currentVote && "border-border/70 hover:border-primary/40 hover:bg-surface"
      )}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <button
        type="button"
        disabled={isPending || currentVote === "up"}
        onClick={() => handleVote("up")}
        className={cn(
          "flex items-center justify-center size-6 rounded transition-colors cursor-pointer",
          currentVote === "up"
            ? "text-primary bg-primary/15 cursor-default font-bold"
            : "text-muted-foreground hover:text-primary hover:bg-primary/10",
          isPending && "opacity-50 pointer-events-none"
        )}
        aria-label="Upvote"
        title={currentVote === "up" ? "Upvoted by you" : "Upvote"}
      >
        <ChevronUpIcon className="size-4" />
      </button>

      <span
        className={cn(
          "text-xs font-semibold tabular-nums py-0.5 leading-none transition-colors",
          currentVote === "up" && "text-primary font-bold",
          currentVote === "down" && "text-destructive",
          !currentVote && "text-foreground"
        )}
      >
        {voteCount}
      </span>

      <button
        type="button"
        disabled={isPending || currentVote === "down"}
        onClick={() => handleVote("down")}
        className={cn(
          "flex items-center justify-center size-5 rounded transition-colors cursor-pointer",
          currentVote === "down"
            ? "text-destructive bg-destructive/15 cursor-default font-bold"
            : "text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10",
          isPending && "opacity-50 pointer-events-none"
        )}
        aria-label="Downvote"
        title={currentVote === "down" ? "Downvoted by you" : "Downvote"}
      >
        <ChevronDownIcon className="size-3.5" />
      </button>
    </div>
  );
}
