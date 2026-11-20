"use client";

import { Button } from "../ui/button";
import { FormField } from "../forms/form-field";
import { CheckCircle2Icon, Loader2Icon, SparklesIcon, ExternalLinkIcon } from "lucide-react";
import { SubmitProduct } from "@/lib/products/server-actions";
import { useActionState, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  error: undefined,
  success: false,
};

export default function ProductSubmitForm() {
  const [state, formAction, isPending] = useActionState(SubmitProduct, initialState);
  const [productName, setProductName] = useState("");
  const [slug, setSlug] = useState("");
  const prevSuccess = useRef(false);

  const { error, message, success } = state;

  // Show toast on submission results
  useEffect(() => {
    if (success && !prevSuccess.current) {
      toast.success({
        title: "Submitted!",
        description: message || "Your project has been submitted for review.",
      });
    } else if (!success && message && message !== "") {
      toast.destructive({
        title: "Submission failed",
        description: message,
      });
    }
    prevSuccess.current = success;
  }, [success, message]);

  // Auto-generate slug from name if slug hasn't been manually edited
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        <h3 className="text-xl font-bold text-foreground">Product Submitted!</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          {message || "Your project has been submitted successfully and is queued for community review."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            nativeButton={false}
            render={<Link href="/explore"></Link>}
            variant="default"
            size="default"
            className="cursor-pointer"
          >
            Explore Other Products
          </Button>
          <Button
            variant="outline"
            size="default"
            onClick={() => window.location.reload()}
            className="cursor-pointer"
          >
            Submit Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
      <form className="space-y-5" action={formAction}>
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
          helperText="Max 200 characters. Shown on project cards and search listings."
          error={error?.tagline}
        />

        <FormField
          label="Description"
          id="description"
          name="description"
          placeholder="Tell the community what problem your product solves, how you built it, and who it's for..."
          textarea
          error={error?.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            label="Website URL"
            id="url"
            name="url"
            placeholder="https://example.com"
            required
            helperText="Include the full URL starting with https://"
            error={error?.url}
          />

          <FormField
            label="Tags"
            id="tags"
            name="tags"
            placeholder="AI, SaaS, Productivity, Design"
            required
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
                Submitting your project...
              </>
            ) : (
              <>
                <SparklesIcon className="mr-2 h-4 w-4" />
                Submit Project for Review
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
