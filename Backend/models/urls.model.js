


const { pgTable, varchar, text, integer, uuid, timestamp } = require("drizzle-orm/pg-core");
const { usersTable } = require("../models/user.model.js");

const urlsTable = pgTable("urls", {
  id: uuid("id").defaultRandom().primaryKey(),

  shortCode: varchar("code", { length: 255 }).notNull(),
  targetURL: varchar("target_url", { length: 255 }).notNull(),

  userId:uuid('user_id').references(()=>usersTable.id).notNull(),

  createdAt: timestamp("createdat").defaultNow().notNull(),
  updatedAt: timestamp("updatedat").defaultNow().notNull(),
});

module.exports = { urlsTable };
