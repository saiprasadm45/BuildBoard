import VotingButton from "@/components/products/voting-button";
import { buttonVariants } from "@/components/ui/button";
import { notFound } from "next/navigation";
import {
  getfeatureProducts,
  getProductBySlug,
} from "@/lib/products/product-select";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ExternalLinkIcon,
  GlobeIcon,
  SparklesIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const generateStaticParams = async () => {
  const products = await getfeatureProducts();
  return products.map((product) => ({
    slug: product.slug.toString(),
  }));
};

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const {
    name,
    tagline,
    description,
    tags,
    submittedBy,
    voteCount,
    websiteUrl,
    createdAt,
  } = product;

  const formattedDate = createdAt
    ? new Date(createdAt.toISOString()).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Recently";

  return (
    <div className="py-10 sm:py-14">
      <div className="wrapper">
        {/* Back Link */}
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors duration-150 group"
        >
          <ArrowLeftIcon className="size-3.5 transition-transform duration-150 group-hover:-translate-x-1" />
          Back to all projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Main content area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header info */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  {name}
                </h1>
                {voteCount > 100 && (
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs px-2.5 py-1 gap-1">
                    <SparklesIcon className="size-3.5 fill-current" />
                    Featured Project
                  </Badge>
                )}
              </div>

              {tagline && (
                <p className="text-lg text-muted-foreground font-normal leading-relaxed">
                  {tagline}
                </p>
              )}

              {/* Tags */}
              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {tags.map((tag: string) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs px-2.5 py-1 font-normal bg-secondary/80 text-secondary-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* About / Description */}
            <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                About this project
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {description || "No detailed description provided for this product yet."}
              </div>
            </div>

            {/* Metadata Card */}
            <div className="rounded-2xl border border-border/70 bg-surface/40 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                Project Overview
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center justify-center size-8 rounded-lg bg-surface border border-border/60 text-muted-foreground">
                    <CalendarIcon className="size-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-muted-foreground font-normal">Launched</span>
                    <span className="font-medium text-foreground">{formattedDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center justify-center size-8 rounded-lg bg-surface border border-border/60 text-muted-foreground">
                    <UserIcon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-muted-foreground font-normal">Submitted by</span>
                    <span className="font-medium text-foreground truncate block">
                      {submittedBy || "Anonymous Builder"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">
                    Support this product
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Upvote if you find this project valuable or interesting.
                  </p>
                </div>

                <VotingButton
                  product_id={product.id}
                  voteCount={voteCount}
                  variant="full"
                />

                {websiteUrl && (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full h-11 text-sm font-semibold cursor-pointer rounded-xl inline-flex items-center justify-center gap-2"
                    )}
                  >
                    <GlobeIcon className="size-4" />
                    Visit Website
                    <ExternalLinkIcon className="size-3.5 opacity-70 ml-0.5" />
                  </a>
                )}
              </div>

              {/* Share prompt */}
              <div className="rounded-xl border border-border/60 bg-surface/30 p-4 text-xs text-muted-foreground text-center">
                Built something exciting too?{" "}
                <Link href="/submit" className="text-primary font-medium hover:underline">
                  Submit your project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
