"use client";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/forms/form-field";
import { CheckCircle2Icon, Loader2Icon, RotateCcwIcon } from "lucide-react";
import { resubmitProduct, type ResubmitState } from "@/lib/products/workplace-actions";
import { useActionState, useState } from "react";
import { Producttype } from "@/types";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

const initialState: ResubmitState = {
  message: "",
  error: undefined,
  success: false,
};

export default function ResubmitForm({ product }: { product: Producttype }) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: typeof initialState | undefined, formData: FormData) => {
      const result = await resubmitProduct(prevState, formData);
      if (result.success) {
        toast.success({
          title: "Resubmitted",
          description: result.message,
        });
      } else if (!result.success && result.message) {
        toast.destructive({
          title: "Resubmission failed",
          description: result.message,
        });
      }
      return result;
    },
    initialState
  );

  const [productName, setProductName] = useState(product.name);
  const [slug, setSlug] = useState(product.slug);

  const { error, message, success } = state;

  const handleNameChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const val = e.target.value;
    setProductName(val);
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setSlug(generatedSlug);
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center space-y-4 animate-fade-in-up">
        <div className="inline-flex items-center justify-center size-12 rounded-full bg-primary/10 text-primary mx-auto">
          <CheckCircle2Icon className="size-6" />
        </div>
        <h3 className="text-xl font-bold text-foreground">
          Project Resubmitted!
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          {message ||
            "Your project has been resubmitted and is queued for review."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            nativeButton={false}
            render={<Link href="/workplace"></Link>}
            variant="default"
            size="default"
            className="cursor-pointer"
          >
            Back to My Workplace
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/explore"></Link>}
            variant="outline"
            size="default"
            className="cursor-pointer"
          >
            Explore Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
      <form className="space-y-5" action={formAction}>
        <input type="hidden" name="productId" value={product.id} />

        {message && !success && (
          <div className="p-3.5 rounded-xl border border-destructive/20 bg-destructive/5 text-destructive text-sm font-medium animate-fade-in">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            label="Product Name"
            id="name"
            name="name"
            placeholder="e.g. Acme Studio"
            required
            defaultValue={productName}
            onChange={handleNameChange}
            error={error?.name}
          />

          <FormField
            label="Slug"
            id="slug"
            name="slug"
            placeholder="e.g. acme-studio"
            required
            defaultValue={slug}
            onChange={(e) => setSlug(e.target.value)}
            helperText="Unique URL path: buildboard.com/products/slug"
            error={error?.slug}
          />
        </div>

        <FormField
          label="Tagline"
          id="tagline"
          name="tagline"
          placeholder="A short, catchy one-line description"
          defaultValue={product.tagline || ""}
          helperText="Max 200 characters. Shown on project cards and search listings."
          error={error?.tagline}
        />

        <FormField
          label="Description"
          id="description"
          name="description"
          placeholder="Tell the community what problem your product solves, how you built it, and who it's for..."
          textarea
          defaultValue={product.description || ""}
          error={error?.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            label="Website URL"
            id="url"
            name="url"
            placeholder="https://example.com"
            required
            defaultValue={product.websiteUrl || ""}
            helperText="Include the full URL starting with https://"
            error={error?.url}
          />

          <FormField
            label="Tags"
            id="tags"
            name="tags"
            placeholder="AI, SaaS, Productivity, Design"
            required
            defaultValue={
              product.tags ? product.tags.join(", ") : ""
            }
            helperText="Comma-separated categories for discovery"
            error={error?.tags}
          />
        </div>

        <div className="pt-3">
          <Button
            type="submit"
            disabled={isPending}
            size="lg"
            className="w-full h-11 text-sm font-semibold cursor-pointer rounded-xl transition-all"
          >
            {isPending ? (
              <>
                <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                Resubmitting your project...
              </>
            ) : (
              <>
                <RotateCcwIcon className="mr-2 h-4 w-4" />
                Resubmit for Review
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
