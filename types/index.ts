import { InferSelectModel } from "drizzle-orm";
import { products, votes } from "../db/schema";

export type Producttype = InferSelectModel<typeof products>;
export type VoteType = InferSelectModel<typeof votes>;