import { InferSelectModel } from "drizzle-orm";
import { products } from "../db/schema";

export type Producttype = InferSelectModel<typeof products>;