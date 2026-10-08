import SectionHeader from "../common/section-header";
import { StarIcon, ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "../products/product-card";
import {getfeatureProducts} from "@/lib/products/product-select"

// const FeaturedProducts = [
//   {
//     id: 1,
//     title: "Hindustan Ai",
//     description:
//       "An AI-powered text generator built with Next.js, React, TypeScript, and Tailwind CSS. Enter any prompt and receive intelligent, Markdown-formatted AI responses through a clean and responsive interface.",
//     tags: ["Ai", "saas", "text-generator"],
//     votes: 120,
//     isfeatured: true,
//   },
//    {
//     id: 2,
//     title: "Buildboard",
//     description: "A community platform for creators to showcase their apps, AI tools, SaaS products, and creative projects. Authentic launches, real builders, genuine feedback.",
//     tags: ["Next.js", "Project-showcasing", "saas", "community"],
//     votes: 510,
//     isfeatured: true,
//   },
//    {
//     id: 3,
//     title: "FitTrack-Ai fitness Tracker",
//     description: "An ai fitness tracker that uses AI to analyze your workouts, provide personalized recommendations, and help you achieve your fitness goals. Built with React, TypeScript, and Tailwind CSS.",
//     tags: ["Ai", "Fitness", "Personalized"],
//     votes: 79,
//     isfeatured: false,
//   },
// ];

async function FeatureCards() {
  "use cache";
  const featureProducts = await getfeatureProducts()
  return (
    <section className="py-25 bg-muted/20">
      <div className="wrapper">
        <div className="flex justify-between items-center mb-8">
          <SectionHeader
            title="Featured Today"
            icon={StarIcon}
            description="Top picks from our community this week"
          />
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/projects"></Link>}
            className="hidden sm:flex items-center"
          >
            View All <ArrowUpRightIcon className="size-5" />
          </Button>
        </div>
        <div className="grid-wrapper">
            {featureProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCards;
