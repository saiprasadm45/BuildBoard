import { Calendar1Icon, RocketIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import ProductCard from "../products/product-card";
import EmptyState from "../common/empty-state";
import { recentlyLaunchedProducts } from "@/lib/products/product-select";


//[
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

export default async function RecentlyLaunchedProducts() {
const RecentlyLaunchedProduct = await recentlyLaunchedProducts()

    return(
        <section className="py-20">
            <div className="wrapper space-y-12">
            <SectionHeader title="Recently Launched" icon={RocketIcon} description="Discover the latest products from our community"/>
            {RecentlyLaunchedProduct.length > 0 ? (  <div className="grid-wrapper">
                        {RecentlyLaunchedProduct.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>) : <EmptyState message="No products launched in the last week, Please Check back soon for new launches" icon={Calendar1Icon} />}
        </div>
        </section>
    )
}