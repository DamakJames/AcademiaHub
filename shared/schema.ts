export * from "./models/auth";
import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Resources (Past questions, materials)
export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // 'past_question', 'material', 'textbook'
  school: text("school"),
  faculty: text("faculty"),
  department: text("department"),
  courseCode: text("course_code"),
  level: text("level"),
  content: text("content"), // For read-only text content
  isPremium: boolean("is_premium").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertResourceSchema = createInsertSchema(resources).omit({ id: true, createdAt: true });

// Tests (CBT)
export const tests = pgTable("tests", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  courseCode: text("course_code"),
  durationMinutes: integer("duration_minutes").notNull(),
  description: text("description"),
  isPremium: boolean("is_premium").default(false).notNull(),
});

export const insertTestSchema = createInsertSchema(tests).omit({ id: true });

// Questions for Tests
export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  testId: integer("test_id").references(() => tests.id),
  questionText: text("question_text").notNull(),
  options: jsonb("options").notNull(), // Array of strings e.g. ["A", "B", "C", "D"]
  correctOption: integer("correct_option").notNull(), // Index of correct option
});

export const insertQuestionSchema = createInsertSchema(questions).omit({ id: true });

// Housing Listings
export const housingListings = pgTable("housing_listings", {
  id: serial("id").primaryKey(),
  location: text("location").notNull(),
  price: text("price").notNull(),
  agentContact: text("agent_contact").notNull(),
  imageUrl: text("image_url"),
  description: text("description"),
  agentId: integer("agent_id"), // Optional link to agent
});

export const insertHousingSchema = createInsertSchema(housingListings).omit({ id: true });

// Agents
export const agents = pgTable("agents", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  area: text("area").notNull(),
  contactInfo: text("contact_info").notNull(),
  imageUrl: text("image_url"),
});

export const insertAgentSchema = createInsertSchema(agents).omit({ id: true });

// GPA Records
export const gpaRecords = pgTable("gpa_records", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // Link to auth user
  courseTitle: text("course_title").notNull(),
  creditUnit: integer("credit_unit").notNull(),
  grade: text("grade").notNull(), // A, B, C, D, E, F
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGpaRecordSchema = createInsertSchema(gpaRecords).omit({ id: true, createdAt: true });

// Types
export type Resource = typeof resources.$inferSelect;
export type InsertResource = z.infer<typeof insertResourceSchema>;

export type Test = typeof tests.$inferSelect;
export type InsertTest = z.infer<typeof insertTestSchema>;

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;

export type HousingListing = typeof housingListings.$inferSelect;
export type InsertHousingListing = z.infer<typeof insertHousingSchema>;

export type Agent = typeof agents.$inferSelect;
export type InsertAgent = z.infer<typeof insertAgentSchema>;

export type GpaRecord = typeof gpaRecords.$inferSelect;
export type InsertGpaRecord = z.infer<typeof insertGpaRecordSchema>;
