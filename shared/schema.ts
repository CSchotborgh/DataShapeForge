import { pgTable, text, serial, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const excelFiles = pgTable("excel_files", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // Add file type
  data: jsonb("data").notNull(),
  template: jsonb("template").notNull(),
  errorData: jsonb("error_data"),
  mapping: jsonb("mapping"),
  preview: text("preview"), // Add preview URL for images
});

export const insertExcelFileSchema = createInsertSchema(excelFiles).pick({
  name: true,
  type: true,
  data: true,
  template: true,
  errorData: true,
  mapping: true,
  preview: true,
});

export type InsertExcelFile = z.infer<typeof insertExcelFileSchema>;
export type ExcelFile = typeof excelFiles.$inferSelect;