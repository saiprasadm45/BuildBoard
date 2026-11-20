"use server";

import { db } from "@/db";
import { products } from "@/db/schema";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { productSchema } from "./product-validation";

/**
 * Fetch all products belonging to the authenticated user.
 */
export async function getUserProducts() {
  const { userId } = await auth();
  if (!userId) {
    return [];
  }

  const userProducts = await db
    .select()
    .from(products)
    .where(eq(products.userId, userId));

  return userProducts;
}

/**
 * Resubmit a rejected product with updated data.
 * - Verifies authentication
 * - Verifies product ownership
 * - Verifies product is currently rejected
 * - Updates product fields and resets status to pending
 */
export type ResubmitState = {
  message: string;
  error?: Record<string, string[]>;
  success: boolean;
};

export async function resubmitProduct(
  prevState: ResubmitState | undefined,
  formData: FormData
): Promise<ResubmitState> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return {
        success: false,
        error: { auth: ["You must be signed in to resubmit a project."] },
        message: "Authentication required",
      };
    }

    const productId = Number(formData.get("productId"));
    if (!productId || isNaN(productId)) {
      return {
        success: false,
        error: { product: ["Invalid product ID."] },
        message: "Invalid product",
      };
    }

    // Fetch the product and verify ownership + rejected status
    const [existingProduct] = await db
      .select()
      .from(products)
      .where(
        and(
          eq(products.id, productId),
          eq(products.userId, userId),
          eq(products.status, "rejected")
        )
      )
      .limit(1);

    if (!existingProduct) {
      return {
        success: false,
        error: {
          product: [
            "Project not found, or you don't have permission to resubmit it.",
          ],
        },
        message: "Cannot resubmit this project",
      };
    }

    // Validate the form data
    const rawFormData = Object.fromEntries(formData.entries());
    const validated = productSchema.safeParse(rawFormData);

    if (!validated.success) {
      return {
        success: false,
        error: validated.error.flatten().fieldErrors,
        message: "Validation failed, please check your input",
      };
    }

    const { name, slug, tagline, url, description, tags } = validated.data;
    const tagsArray = tags ? tags.filter((t) => typeof t === "string") : [];

    // If slug changed, check for uniqueness
    if (slug !== existingProduct.slug) {
      const [slugConflict] = await db
        .select({ id: products.id })
        .from(products)
        .where(eq(products.slug, slug))
        .limit(1);

      if (slugConflict && slugConflict.id !== productId) {
        return {
          success: false,
          error: { slug: ["This slug is already taken."] },
          message: "Invalid data",
        };
      }
    }

    // Update the product: reset status to pending, clear approvedAt
    await db
      .update(products)
      .set({
        name,
        slug,
        tagline,
        description: description || null,
        websiteUrl: url,
        tags: tagsArray,
        status: "pending",
        approvedAt: null,
      })
      .where(eq(products.id, productId));

    revalidatePath("/workplace");
    revalidatePath("/admin");
    revalidatePath("/explore");

    return {
      success: true,
      error: {},
      message:
        "Project resubmitted successfully! It will be reviewed again shortly.",
    };
  } catch (error) {
    console.error("Resubmit error:", error);
    return {
      success: false,
      error: { server: ["An unexpected error occurred."] },
      message: "Failed to resubmit project",
    };
  }
}

/**
 * Fetch a single product by ID, verifying ownership and rejected status.
 */
export async function getRejectedProductForResubmit(productId: number) {
  const { userId } = await auth();
  if (!userId) return null;

  const [product] = await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.id, productId),
        eq(products.userId, userId),
        eq(products.status, "rejected")
      )
    )
    .limit(1);

  return product || null;
}
