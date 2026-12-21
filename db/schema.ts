import { jsonb, pgTable, text } from 'drizzle-orm/pg-core';

export const estado = pgTable('estado', {
  chave: text('chave').primaryKey(),
  valor: jsonb('valor'),
});
