"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { productSchema } from "./product-validation";
import { constants } from "buffer";
import { log } from "console";
import { sql } from "drizzle-orm";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { z } from "zod";
import { refresh, revalidatePath } from "next/cache";
import { and } from "drizzle-orm";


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

export async function voteOnProduct(
  productId: number,
  targetVote: "up" | "down"
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return {
        success: false,
        error: { user: ["User not authenticated"] },
        message: "You must be signed in to vote",
      };
    }

    // Check existing vote
    const [existingVote] = await db
      .select()
      .from(votes)
      .where(and(eq(votes.userId, userId), eq(votes.productId, productId)))
      .limit(1);

    if (!existingVote) {
      // First-time vote
      await db.insert(votes).values({
        userId,
        productId,
        voteType: targetVote,
      });

      const countDelta = targetVote === "up" ? 1 : -1;
      await db
        .update(products)
        .set({
          voteCount: sql`GREATEST(0, vote_count + ${countDelta})`,
        })
        .where(eq(products.id, productId));

      revalidatePath("/");
      revalidatePath("/explore");

      return {
        success: true,
        message: targetVote === "up" ? "Upvoted!" : "Downvoted",
        userVote: targetVote,
        delta: countDelta,
      };
    }

    if (existingVote.voteType === targetVote) {
      // Already voted with the same direction
      return {
        success: true,
        message: `You already ${targetVote}voted this product`,
        userVote: targetVote,
        delta: 0,
      };
    }

    // Switching vote direction (up -> down or down -> up)
    await db
      .update(votes)
      .set({ voteType: targetVote })
      .where(eq(votes.id, existingVote.id));

    // If switching down -> up: +2; if up -> down: -2
    const switchDelta = targetVote === "up" ? 2 : -2;
    await db
      .update(products)
      .set({
        voteCount: sql`GREATEST(0, vote_count + ${switchDelta})`,
      })
      .where(eq(products.id, productId));

    revalidatePath("/");
    revalidatePath("/explore");

    return {
      success: true,
      message: `Changed vote to ${targetVote}vote`,
      userVote: targetVote,
      delta: switchDelta,
    };
  } catch (error) {
    console.error("Vote error:", error);
    return {
      success: false,
      message: "Failed to record vote",
    };
  }
}

export async function upvoteButton(productId: number) {
  return voteOnProduct(productId, "up");
}

export async function downvoteButton(productId: number) {
  return voteOnProduct(productId, "down");
}

export async function getUserVoteAction(productId: number): Promise<"up" | "down" | null> {
  try {
    const { userId } = await auth();
    if (!userId) return null;
    const [existing] = await db
      .select({ voteType: votes.voteType })
      .from(votes)
      .where(and(eq(votes.userId, userId), eq(votes.productId, productId)))
      .limit(1);
    return (existing?.voteType as "up" | "down") || null;
  } catch {
    return null;
  }
}