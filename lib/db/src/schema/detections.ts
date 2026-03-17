import { pgTable, text, serial, timestamp, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const detectionsTable = pgTable("detections", {
  id: serial("id").primaryKey(),
  diseaseName: text("disease_name").notNull(),
  cropType: text("crop_type").notNull(),
  isHealthy: boolean("is_healthy").notNull().default(false),
  confidence: real("confidence").notNull(),
  description: text("description").notNull(),
  symptoms: text("symptoms").array().notNull().default([]),
  remedyTitles: text("remedy_titles").array().notNull().default([]),
  remedyDescriptions: text("remedy_descriptions").array().notNull().default([]),
  imageData: text("image_data"),
  detectedAt: timestamp("detected_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertDetectionSchema = createInsertSchema(detectionsTable).omit({
  id: true,
  detectedAt: true,
});

export type InsertDetection = z.infer<typeof insertDetectionSchema>;
export type Detection = typeof detectionsTable.$inferSelect;
