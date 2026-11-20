import SectionHeader from "@/components/common/section-header";
import { auth } from "@clerk/nextjs/server";
import { RotateCcwIcon } from "lucide-react";
import { redirect, notFound } from "next/navigation";
import { getRejectedProductForResubmit } from "@/lib/products/workplace-actions";
import ResubmitForm from "@/components/workplace/resubmit-form";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

export default async function ResubmitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { id } = await params;
  const productId = parseInt(id, 10);

  if (isNaN(productId)) {
    notFound();
  }

  const product = await getRejectedProductForResubmit(productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper max-w-3xl mx-auto space-y-8">
        <Link
          href="/workplace"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 group"
        >
          <ArrowLeftIcon className="size-3.5 transition-transform duration-150 group-hover:-translate-x-1" />
          Back to My Workplace
        </Link>

        <SectionHeader
          title="Resubmit Project"
          description="Update your project details and submit again for review"
          icon={RotateCcwIcon}
        />

        <ResubmitForm product={product} />
      </div>
    </div>
  );
}
