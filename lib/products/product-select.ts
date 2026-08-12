import { db } from "@/db";
import { products } from "@/db/schema";
import { eq,desc } from "drizzle-orm";
export async function getfeatureProducts() {
	const productData = await db
		.select()
		.from(products)
		.where(eq(products.status, "approved")).orderBy(desc(products.voteCount));
	return productData;
}

export async function recentlyLaunchedProducts() {
	const productData = await getfeatureProducts();
	const oneweekago = new Date();
	oneweekago.setDate(oneweekago.getDate() - 7);

	return productData.filter(
		(product) =>
			product.createdAt &&
			new Date(product.createdAt.toISOString()) >= oneweekago);
}


console.log(recentlyLaunchedProducts())