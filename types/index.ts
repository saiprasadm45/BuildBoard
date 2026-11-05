import { inferSelectModel } from "drizzle-orm";
import { products } from "../db/schema";

export type Producttype = inferSelectModel<typeof products>;