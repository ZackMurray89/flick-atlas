import {
  pgTable,
  uuid,
  text,
  integer,
  date,
  timestamp,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

import { mediaTypeEnum } from "../enums/mediaTypeEnum";

export const media = pgTable(
  "media",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    tmdbId: integer("tmdb_id").notNull(),
    type: mediaTypeEnum().notNull(),
    title: text("title").notNull(),
    posterPath: text("poster_path"),
    releaseDate: date("release_date"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .$defaultFn(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("media_tmdb_type_unique").on(table.tmdbId, table.type),
    index("media_type_idx").on(table.type),
    index("media_type_created_at_idx").on(table.type, table.createdAt),
  ]
);
