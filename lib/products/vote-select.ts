import { db } from "@/db";
import { votes } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, and, inArray } from "drizzle-orm";

/**
 * Returns the current authenticated user's vote on a product ("up", "down", or null).
 */
export async function getUserVoteForProduct(
  productId: number
): Promise<"up" | "down" | null> {
  try {
    const { userId } = await auth();
    if (!userId) return null;

    const [vote] = await db
      .select({ voteType: votes.voteType })
      .from(votes)
      .where(and(eq(votes.userId, userId), eq(votes.productId, productId)))
      .limit(1);

    return (vote?.voteType as "up" | "down") || null;
  } catch (error) {
    console.error("Error fetching user vote:", error);
    return null;
  }
}

/**
 * Returns a map of productId -> "up" | "down" for the given product IDs for the current user.
 */
export async function getUserVotesForProducts(
  productIds: number[]
): Promise<Record<number, "up" | "down">> {
  if (productIds.length === 0) return {};

  try {
    const { userId } = await auth();
    if (!userId) return {};

    const userVotes = await db
      .select({
        productId: votes.productId,
        voteType: votes.voteType,
      })
      .from(votes)
      .where(
        and(eq(votes.userId, userId), inArray(votes.productId, productIds))
      );

    const map: Record<number, "up" | "down"> = {};
    for (const v of userVotes) {
      map[v.productId] = v.voteType as "up" | "down";
    }
    return map;
  } catch (error) {
    console.error("Error fetching user votes in batch:", error);
    return {};
  }
}
