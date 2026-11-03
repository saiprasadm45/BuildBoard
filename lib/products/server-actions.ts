"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { productSchema } from "./product-validation";
import { constants } from "buffer";
import { log } from "console";
import { sql } from "drizzle-orm";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { z } from "zod";
import { refresh, revalidatePath } from "next/cache";


type FormState = {
	message: string;
	error?: Record<string, string[]>;
	// error?: undefined;
	success: boolean;
};

export async function SubmitProduct(
	prevState: FormState | undefined,
	formData: FormData,
): Promise<FormState> {
	console.log(formData);

	try {
		const { userId } = await auth();
		if (!userId) {
			return {
				success: false,
				error: { user: ["User not authenticated"] },
				message: "User not authenticated",
			};
		}

		//data

		const user = await currentUser();
		// console.log(user)
		const userEmail = user?.emailAddresses?.[0].emailAddress || "Anonymous";

		const rawFormData = Object.fromEntries(formData.entries());

		//validate-data

		const validatedData = productSchema.safeParse(rawFormData);
		// console.log(validatedData)
		console.log(validatedData.data);
		if (!validatedData.success) {
			console.log(validatedData.error.flatten().fieldErrors);
			return {
				success: false,
				error: validatedData.error.flatten().fieldErrors,
				message: "validation failed, please check your input",
			};
		}

		const { name, slug, tagline, url, description, tags } = validatedData.data;

		const tagsArray = tags ? tags.filter((tag) => typeof tag === "string") : [];
		//transform the data

		// const existingProduct = await db.select().from(products)({
		// 	where: eq(products.slug, slug),
		// });

        const existingProduct = await db.select().from(products).where(eq(products.slug, slug)).limit(1);

		if (existingProduct.length > 0) {
			return {
				success: false,
				error: {
					slug: ["This slug is already taken"],
				},
				message: "Invalid data",
			};
		}

		await db.insert(products).values({
			name,
			slug,
			tagline,
			description,
			websiteUrl : url,
			tags: tagsArray,
			status: "pending",
			submittedBy: userEmail,
			userId,
		});

		refresh();

		return {
			success: true,
			error: {},
			message: "Product submitted successfully! It will be reviewed shortly."
		};
	} catch (error) {
		console.error(error);

		if(error instanceof z.ZodError) {
			return {
				success: false,
				error: error.flatten().fieldErrors,
				message: "validation failed, please check your input",
			};
		}

		return {
			success: false,
			error: { server: ["Server error"] },
			message: "Failed to submit product",
		};
	}
}

export async function upvoteButton(productId : number){

	try{

			const { userId } = await auth();
		if (!userId) {
		console.log("User not authenticated");
			return {
				success: false,
				error: { user: ["User not authenticated"] },
				message: "User not authenticated",
			};
		}

		await db.update(products).set({voteCount : sql`GREATEST(0, vote_count + 1)`}).where(eq(products.id, productId));
		revalidatePath("/")

		refresh();

		return {
			success: true,
			message: "upVote successful",
		}

	}catch(error){
		console.log(error)
		return {
			success: false,
			// error: { server: ["Server error"] },
			message: "Failed to upvote for product",
			votecount: 0
		};
	}
	
}

export async function downvoteButton(productId : number){

	try{

			const { userId } = await auth();
		if (!userId) {
		console.log("User not authenticated");
			return {
				success: false,
				error: { user: ["User not authenticated"] },
				message: "User not authenticated",
			};
		}

		await db.update(products).set({voteCount : sql`GREATEST(0, vote_count - 1)`}).where(eq(products.id, productId));
		revalidatePath("/")
		return {
			success: true,
			message: "downVote successful",
		}

	}catch(error){
		console.log(error)
		return {
			success: false,
			// error: { server: ["Server error"] },
			message: "Failed to downvote for product",
			votecount: 0
		};
	}
	
}