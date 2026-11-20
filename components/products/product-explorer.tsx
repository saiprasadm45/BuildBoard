"use client";

import { ClockIcon, X, SearchIcon, SparklesIcon, RotateCcwIcon, LayersIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import ProductCard from "./product-card";
import EmptyState from "../common/empty-state";
import { Producttype } from "@/types";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export default function ProductExplorer({ products }: { products: Producttype[] }) {
  const [sortBy, setSortBy] = useState<"all" | "recent" | "featured">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.tags?.forEach((t) => set.add(t));
    });
    return Array.from(set).slice(0, 10);
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by search
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(q) ||
          product.tagline?.toLowerCase().includes(q) ||
          product.description?.toLowerCase().includes(q) ||
          product.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter((p) =>
        p.tags?.some((t) => t.toLowerCase() === selectedTag.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case "all":
        return filtered.sort((a, b) => b.voteCount - a.voteCount);
      case "featured":
        return filtered.filter((product) => product.voteCount > 100).sort((a, b) => b.voteCount - a.voteCount);
      case "recent":
        return filtered.sort(
          (a, b) =>
            new Date(b.createdAt || "").getTime() -
            new Date(a.createdAt || "").getTime()
        );
      default:
        return filtered;
    }
  }, [searchQuery, products, sortBy, selectedTag]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedTag(null);
    setSortBy("all");
  };

  return (
    <div className="space-y-6">
      {/* Search and Sort controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search projects by name, description, tags..."
            className="w-full pl-9 pr-9 h-10 rounded-xl bg-surface/70 border-border/80 focus:border-primary text-sm transition-all"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="size-5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground flex items-center justify-center rounded cursor-pointer transition-colors"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface/80 border border-border/70 self-start sm:self-auto overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setSortBy("all")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-all duration-150 whitespace-nowrap",
              sortBy === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            <LayersIcon className="size-3.5" />
            All
          </button>
          <button
            type="button"
            onClick={() => setSortBy("featured")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-all duration-150 whitespace-nowrap",
              sortBy === "featured"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            <SparklesIcon className="size-3.5" />
            Featured
          </button>
          <button
            type="button"
            onClick={() => setSortBy("recent")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-all duration-150 whitespace-nowrap",
              sortBy === "recent"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            <ClockIcon className="size-3.5" />
            Recent
          </button>

          {(searchQuery || selectedTag || sortBy !== "all") && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer transition-all"
              title="Reset all filters"
            >
              <RotateCcwIcon className="size-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Tag chips */}
      {allTags.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          <span className="text-xs text-muted-foreground font-medium mr-1">Categories:</span>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={cn(
                "text-sm px-2.5 py-1 rounded-md border transition-all cursor-pointer capitalize",
                selectedTag === tag
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-surface/50 border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Results Meta */}
      <div className="flex items-center justify-between text-sm text-muted-foreground pt-1">
        <span>
          Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </span>
        {selectedTag && (
          <span className="flex items-center gap-1">
            Filtered by: <span className="font-medium text-foreground">{selectedTag}</span>
          </span>
        )}
      </div>

      {/* Grid or Empty */}
      {filteredProducts.length > 0 ? (
        <div className="grid-wrapper">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          message={
            searchQuery || selectedTag
              ? "No products matched your search criteria. Try a different query or reset filters."
              : "No products found in this category."
          }
          icon={SearchIcon}
        />
      )}
    </div>
  );
}
