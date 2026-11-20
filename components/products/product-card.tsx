import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { SparklesIcon } from "lucide-react";
import VotingButton from "./voting-button";
import { Producttype } from "@/types";

export default function ProductCard({
  product,
  userVote,
}: {
  product: Producttype;
  userVote?: "up" | "down" | null;
}) {
  const tags = product.tags ?? [];

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <Card className="h-full flex flex-col justify-between border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-200 rounded-xl overflow-hidden">
        <CardHeader className="p-5 pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <CardTitle className="text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-150 truncate">
                  {product.name}
                </CardTitle>
                {product.voteCount > 100 && (
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-[11px] font-medium px-2 py-0.5 gap-1 shrink-0">
                    <SparklesIcon className="size-3 fill-current" />
                    Featured
                  </Badge>
                )}
              </div>
              {product.tagline && (
                <p className="text-s font-medium text-primary/80 mb-1.5 line-clamp-1">
                  {product.tagline}
                </p>
              )}
              <CardDescription className="line-clamp-2 text-s leading-relaxed text-muted-foreground">
                {product.description}
              </CardDescription>
            </div>

            {/* Voting Button */}
            <div className="shrink-0">
              <VotingButton
                initialVote={userVote}
                voteCount={product.voteCount}
                product_id={product.id}
              />
            </div>
          </div>
        </CardHeader>

        <CardFooter className="px-5 py-3 border-t border-border/50 bg-muted/20 mt-auto">
          <div className="flex gap-1.5 items-center flex-wrap">
            {tags.slice(0, 4).map((tag: string) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-[11px] font-normal px-2 py-0.5 rounded-md bg-secondary/80 text-secondary-foreground"
              >
                {tag}
              </Badge>
            ))}
            {tags.length > 4 && (
              <span className="text-[15px] text-muted-foreground font-medium">
                +{tags.length - 4}
              </span>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
