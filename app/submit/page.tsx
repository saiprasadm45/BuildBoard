import SectionHeader from "@/components/common/section-header";
import ProductSubmitForm from "@/components/products/product-submit-form";
import { SparklesIcon, ShieldCheckIcon } from "lucide-react";

export default function SubmitPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrapper">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            icon={SparklesIcon}
            title="Launch Your Product"
            description="Share your creation with thousands of builders, enthusiasts, and early adopters."
          />

          <div className="mt-8">
            <ProductSubmitForm />
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheckIcon className="size-4 text-primary" />
            <span>Submissions are manually reviewed to maintain community quality standards.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
