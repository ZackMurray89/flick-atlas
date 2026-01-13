import { pgTable, uuid, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

import { users } from "./users";
import { reviews } from "./reviews";

export const reviewLikes = pgTable(
  "review_likes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    reviewId: uuid("review_id")
      .references(() => reviews.id, { onDelete: "cascade" })
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .$defaultFn(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("review_likes_user_review_unique").on(
      table.userId,
      table.reviewId
    ),
  ]
);
