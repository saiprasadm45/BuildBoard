import { db } from "@/db"
import { products } from "@/db/schema"
import { eq } from "drizzle-orm"
export async function getfeatureProducts(){
    const productData = await db.select().from(products).where(eq(products.status, "approved"))
    return productData
}