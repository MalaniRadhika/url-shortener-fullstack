const { pgTable, varchar, text, integer, uuid, timestamp } = require("drizzle-orm/pg-core");

const usersTable = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),

  firstName: varchar("firstname", { length: 255 }).notNull(),
  lastName: varchar("lastname", { length: 255 }).notNull(),

  email: varchar("email", { length: 255 }).notNull().unique(),

  age: integer("age").notNull(),

  password: text("password").notNull(),
  salt: text("salt").notNull(),

  createdAt: timestamp("createdat").defaultNow().notNull(),
  updatedAt: timestamp("updatedat").defaultNow().notNull(),
});

module.exports = { usersTable };




