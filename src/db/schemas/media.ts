import {
  pgTable,
  uuid,
  text,
  integer,
  date,
  timestamp,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";

const mediaTypes = ["movie", "tv"] as const;
const mediaTypeEnum = pgEnum("media_type_enum", mediaTypes);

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
  ]
);
