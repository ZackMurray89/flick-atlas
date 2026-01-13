import { pgTable, uuid, timestamp } from "drizzle-orm/pg-core";

import { users } from "./users";
import { media } from "./media";
import { reviews } from "./reviews";
import { activityTypeEnum } from "../enums/activityTypeEnum";

export const activityFeed = pgTable("activity_feed", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: activityTypeEnum().notNull(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  mediaId: uuid("media_id").references(() => media.id, {
    onDelete: "cascade",
  }),
  reviewId: uuid("review_id").references(() => reviews.id, {
    onDelete: "cascade",
  }),
  targetUserId: uuid("target_user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .$defaultFn(() => new Date())
    .notNull(),
});
