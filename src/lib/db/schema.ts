import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const clients = pgTable("clients", {
  id: uuid("id")
    .defaultRandom()
    .primaryKey(),

  name: varchar("name", { length: 150 })
    .notNull(),

  companyName: varchar("company_name", { length: 200 }),

  videoPublicId: text("video_public_id"),

  username: varchar("username", { length: 100 })
    .notNull()
    .unique(),

  passwordHash: text("password_hash")
    .notNull(),

  isActive: boolean("is_active")
    .default(true)
    .notNull(),

  lastLoginAt: timestamp("last_login_at", {
    withTimezone: true,
  }),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const greetingViews = pgTable(
  "greeting_views",
  {
    id: uuid("id")
      .defaultRandom()
      .primaryKey(),

    clientId: uuid("client_id")
      .notNull()
      .references(() => clients.id, {
        onDelete: "cascade",
      }),

    startedAt: timestamp("started_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    completedAt: timestamp("completed_at", {
      withTimezone: true,
    }),
  },
  (table) => [
    index("greeting_views_client_id_idx")
      .on(table.clientId),
  ]
);

export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;

export type GreetingView = typeof greetingViews.$inferSelect;
export type NewGreetingView = typeof greetingViews.$inferInsert;

