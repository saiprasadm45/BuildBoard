import VotingButton from "@/components/products/voting-button";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import {
	getfeatureProducts,
	getProductBySlug,
} from "@/lib/products/product-select";
import {
	ArrowLeftIcon,
	CalendarIcon,
	ExternalLink,
	Icon,
	MoveLeft,
	Star,
	StarIcon,
	User,
	UserIcon,
} from "lucide-react";
import Link from "next/link";
import SectionHeader from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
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

	{
		if (!product) {
			notFound();
		}
	}

	const {
		name,
		tagline,
		description,
		tags,
		submittedBy,
		voteCount,
		websiteUrl,
	} = product;

	return (
		<div className="py-16">
			<div className="wrapper">
				<Link
					href="/explore"
					className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
				>
					<ArrowLeftIcon className="size-4" /> Back to Explore
				</Link>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
					<div className="lg:col-span-2 space-y-6">
						<div className="flex items-start gap-6">
							<div className="flex-1 min-w-0">
								<div className="mb-6">
									<SectionHeader
										title={name}
										icon={StarIcon}
										description={tagline ?? ""}
									/>

									<div className="flex flex-wrap gap-2">
										{tags?.map((tag) => (
											<Badge key={tag} variant="secondary">
												{tag}
											</Badge>
										))}
									</div>
								</div>

								<div className="prose prose-neutral dark:prose-invert max-w-none mb-5">
									<h2 className="text-xl font-semibold mb-3">About</h2>
									<p className="text-muted-foreground leading-relaxed">
										{description}
									</p>
								</div>

								<div className="border rounded-lg p-6 bg-primary/10">
									<h2 className="font-semibold text-lg mb-4">
										Product Details
									</h2>
									{[
										{
											label: "Launched:",
											value: new Date(
												product.createdAt?.toISOString() ?? "",
											).toLocaleDateString(),
											icon: CalendarIcon,
										},
										{
											label: "Submitted by:",
											value: submittedBy,
											icon: UserIcon,
										},
									].map(({ label, value, icon: Icon }) => (
										<div
											key={label}
											className="flex items-center gap-3 text-sm"
										>
											{Icon && (
												<Icon className="size-4 text-muted-foreground" />
											)}
											<span className="text-muted-foreground">{label}</span>
											<span className="font-medium">{value}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
					<div className="lg:col-span-1">
						<div className="sticky top-24 space-y-4">
							<div className="border rounded-lg p-6 pb-0 bg-background">
								<div className="text-center mb-6">
									<p className="text-sm text-muted-foreground mb-2">
										Support this product
									</p>
									<VotingButton
										product_id={product?.id}
										voteCount={voteCount}
									/>

									{voteCount > 100 && (
										<div className="pt-6 border-t">
											<Badge className="w-full justify-center py-3">
												🔥 Featured Product
											</Badge>
										</div>
									)}
								</div>
							</div>
							{websiteUrl && (
								<Button
									asChild
									className=" w-full rounded-lg"
									variant={"outline"}
								>
									<a
										href={websiteUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center justify-center"
									>
										Visit Website <ExternalLink className="size-4 ml-2" />
									</a>
								</Button>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>

		// <div className="wrapper flex flex-col lg:flex-row gap-2 lg:gap-4">
		// 	{/* namste {slug} */}

		// 	<div className="flex flex-col gap-4 py-15 lg:w-2/3">
		// 		<a href="/" className="flex items-center gap-1.5">
		// 			<MoveLeft /> Back to Explore
		// 		</a>
		// 		<h1 className=" flex items-center gap-2 text-3xl font-bold">
		// 			<Star size={35} className="text-primary" /> {product?.name}
		// 		</h1>
		// 		<p className="text-lg text-muted-foreground">{product?.tagline}</p>
		// 		<p>
		// 			{product?.tags?.map((tag) => (
		// 				<span
		// 					key={tag}
		// 					className="hover:cursor-pointer inline-block bg-sidebar-accent text-white px-3 py-1 rounded-full text-xs mr-2"
		// 				>
		// 					{tag}
		// 				</span>
		// 			))}
		// 		</p>
		// 		<h2 className="font-semibold text-xl">About</h2>
		// 		<p className="text-muted-foreground">{product?.description}</p>

		// 		<div className="mt-4 border p-5 flex flex-col gap-2.5 rounded-lg bg-accent/40">
		// 			<h2 className="font-semibold text-xl">Product Details</h2>
		// 			<div className="flex items-center gap-2">
		// 				<span>
		// 					<Calendar />
		// 				</span>
		// 				<span>Launched: 11/29/2025</span>
		// 			</div>
		// 			<div className="flex items-center gap-2">
		// 				<span>
		// 					<User />
		// 				</span>
		// 				<span>Submitted by: {product?.submittedBy}</span>
		// 			</div>
		// 		</div>
		// 	</div>
		// 	<div className="lg:w-1/3 flex flex-col justify-center gap-4 mb-3.5">
		// 		<div className="p-5 border rounded-lg">
		// 			<div className="border-b mx-auto text-center py-2.5 mb-5.5">
		// 				<h3>Support this product</h3>
		// 				<VotingButton
		// 					hasVoted={true}
		// 					voteCount={product?.voteCount}
		// 					product_id={product?.id}
		// 				/>
		// 			</div>

		// 			{product?.voteCount > 100 && (
		// 				<Button className="rounded-full w-full">🔥 Featured Product</Button>
		// 			)}
		// 		</div>

		// 		{product?.websiteUrl && (
		// 			<a
		// 				href={product.websiteUrl}
		// 				target="_blank"
		// 				rel="noopener noreferrer"
		// 				className="mt-3 px-3 border rounded-lg flex items-center justify-center gap-2 py-2 hover:bg-accent/70 transition-colors"
		// 			>
		// 				Visit Website
		// 				<ExternalLink className="h-4 w-4" />
		// 			</a>
		// 		)}

		// 		{/* <div className="mt-3 px-3 border rounded-lg flex items-center justify-center gap-4 py-1 hover:cursor-pointer hover:bg-accent/70 transition-colors">
		//       <a href={product?.websiteUrl} target="_blank">
		//         <span>Visit Website</span>
		//       <span><ExternalLink /></span>
		//       </a>
		//     </div> */}
		// 	</div>
		// </div>
	);
}
