"use server";

import { db } from "@/db";
import { products } from "@/db/schema";
import { Producttype } from "@/types";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth} from "@clerk/nextjs/server";

export const approveProductAction = async (productId: Producttype["id"]) => {
  console.log("Approve product", productId);

  try {
    await db
      .update(products)
      .set({ status: "approved", approvedAt: new Date() })
      .where(eq(products.id, productId));

    revalidatePath("/admin");
    revalidatePath("/workplace");
    revalidatePath("/explore");

    return {
      success: true,
      message: "Product approved successfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "Failed to approve product",
    };
  }
};

export const rejectProductAction = async (productId: Producttype["id"]) => {
  console.log("Reject product", productId);
  try {
    await db
      .update(products)
      .set({ status: "rejected" })
      .where(eq(products.id, productId));

    revalidatePath("/admin");
    revalidatePath("/workplace");

    return {
      success: true,
      message: "Product rejected successfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "Failed to reject product",
    };
  }
};


export async function deleteproduct(productId: number) {
  await db
    .delete(products)
    .where(eq(products.id, productId));

  return { success: true };
}

export async function deleteProductAction(id: number) {
  try {

		const { userId } = await auth();
		if (!userId) {
		console.log("User not authenticated");
			return {
				success: false,
				error: { user: ["User not authenticated"] },
				message: "User not authenticated",
			};
		}

    await deleteproduct(id);

    revalidatePath("/products");
    revalidatePath("/workplace");
    revalidatePath("/admin");

    return {
      success: true,
      message: "Product deleted successfully",
    };
  } catch (error) {
    console.error("Delete error:", error);

    return {
      success: false,
      message: "Failed to delete product",
    };
  }
}