import { pgEnum } from "drizzle-orm/pg-core";

export const activityTypeEnum = pgEnum("activity_type_enum", [
  "rating",
  "review",
  "review_like",
  "follow",
  "watchlist_add",
  "list_create",
  "list_add",
]);
