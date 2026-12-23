import { pgTable, unique, uuid, varchar, text } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	firstname: varchar({ length: 100 }).notNull(),
	lastname: varchar({ length: 100 }).notNull(),
	email: varchar({ length: 255 }).notNull(),
	password: text().notNull(),
	role: varchar({ length: 20 }).default('user').notNull(),
}, (table) => [
	unique("users_email_key").on(table.email),
]);
