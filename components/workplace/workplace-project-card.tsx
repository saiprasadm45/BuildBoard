"use client";

import { Producttype } from "@/types";
import {
  ExternalLinkIcon,
  CalendarIcon,
  RotateCcwIcon,
  ArrowUpRightIcon,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import DeleteButton from "../common/delete-btn";

export default function WorkplaceProjectCard({
  product,
}: {
  product: Producttype;
}) {
  const formattedDate = product.createdAt
    ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(product.createdAt.toISOString()))
    : "";

  return (
    <Card className="border border-border/80 rounded-xl p-5 bg-card hover:border-border transition-all duration-150">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base font-semibold text-foreground truncate">
              {product.name}
            </CardTitle>

            <Badge
              className={cn(
                "capitalize text-sm font-medium px-2 py-0.5",
                product.status === "pending" &&
                  "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
                product.status === "approved" &&
                  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
                product.status === "rejected" &&
                  "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
              )}
            >
              {product.status}
            </Badge>
          </div>

          {product.tagline && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.tagline}
            </p>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {product.tags.map((tag: string) => (
                <Badge
                  variant="secondary"
                  key={tag}
                  className="text-[15px] font-normal px-2 py-0.5 bg-secondary/80 text-secondary-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground pt-1">
            {formattedDate && (
              <span className="flex items-center gap-1.5">
                <CalendarIcon className="size-3.5 text-muted-foreground/70" />
                <span>{formattedDate}</span>
              </span>
            )}

            {product.websiteUrl && (
              <a
                href={product.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline font-medium"
              >
                Website <ExternalLinkIcon className="size-3" />
              </a>
            )}

            {product.voteCount > 0 && (
              <span className="flex items-center gap-1.5">
                <ArrowUpRightIcon className="size-3.5 text-primary" />
                <span>
                  {product.voteCount}{" "}
                  {product.voteCount === 1 ? "vote" : "votes"}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
          {product.status === "approved" && (
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer h-8 text-xs font-medium gap-1.5"
              nativeButton={false}
              render={<Link href={`/products/${product.slug}`}></Link>}
            >
              <ExternalLinkIcon className="size-3.5" />
              View
            </Button>
          )}

          {product.status === "rejected" && (
            <Button
              variant="default"
              size="sm"
              className="cursor-pointer h-8 text-xs font-semibold gap-1.5"
              nativeButton={false}
              render={<Link href={`/workplace/resubmit/${product.id}`}></Link>}
            >
              <RotateCcwIcon className="size-3.5" />
              Resubmit
            </Button>
          )}

          <DeleteButton id={product.id} />
        </div>
      </div>
    </Card>
  );
}
