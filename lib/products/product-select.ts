import { db } from "@/db";
import { connection } from "next/server";
import { products } from "@/db/schema";
import { eq,desc } from "drizzle-orm";

export async function getfeatureProducts() {
	"use cache";
	const productData = await db
		.select()
		.from(products)
		.where(eq(products.status, "approved")).orderBy(desc(products.voteCount));
	return productData;
}

export async function getApprovedProducts() {
	const productData = await db
		.select()
		.from(products)
		.where(eq(products.status, "approved")).orderBy(desc(products.voteCount));
	return productData;
}

export async function getAllProducts() {
	const productData = await db
		.select()
		.from(products);
	return productData;
}

export async function recentlyLaunchedProducts() {
	await connection()
	const productData = await getApprovedProducts();
	const oneweekago = new Date();
	oneweekago.setDate(oneweekago.getDate() - 7);

	return productData.filter(
		(product) =>
			product.createdAt &&
			new Date(product.createdAt.toISOString()) >= oneweekago);
}


console.log(recentlyLaunchedProducts())

export async function getProductBySlug(slug: string) {
	"use cache";
	const productData = await db
		.select()
		.from(products)
		.where(eq(products.slug, slug));
	return productData[0];
}