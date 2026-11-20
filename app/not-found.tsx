import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, CompassIcon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center size-20 rounded-3xl bg-primary/10 border border-primary/20 text-primary">
          <span className="text-3xl font-extrabold tracking-tight">404</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or removed.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            nativeButton={false}
            render={<Link href="/"></Link>}
            variant="default"
            size="default"
            className="cursor-pointer w-full sm:w-auto"
          >
            <ArrowLeftIcon className="size-4 mr-1.5" />
            Back to Home
          </Button>

          <Button
            nativeButton={false}
            render={<Link href="/explore"></Link>}
            variant="outline"
            size="default"
            className="cursor-pointer w-full sm:w-auto"
          >
            <CompassIcon className="size-4 mr-1.5" />
            Explore Projects
          </Button>
        </div>
      </div>
    </div>
  );
}
