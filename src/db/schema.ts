import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const snippets = pgTable('snippets', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  code: text('code').notNull(),
  language: text('language').notNull().default('typescript'),
  description: text('description'),
  author: text('author').default('Anonymous'),
  views: integer('views').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

