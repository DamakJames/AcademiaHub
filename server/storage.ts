import { db } from "./db";
import {
  resources,
  tests,
  questions,
  housingListings,
  agents,
  gpaRecords,
  users,
  type Resource,
  type Test,
  type Question,
  type HousingListing,
  type Agent,
  type GpaRecord,
  type InsertGpaRecord,
  type User
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Resources
  getResources(filters?: { type?: string; level?: string; search?: string }): Promise<Resource[]>;
  getResource(id: number): Promise<Resource | undefined>;
  
  // Tests
  getTests(): Promise<Test[]>;
  getTest(id: number): Promise<Test | undefined>;
  getTestQuestions(testId: number): Promise<Question[]>;
  
  // Housing & Agents
  getHousingListings(): Promise<HousingListing[]>;
  getAgents(): Promise<Agent[]>;
  
  // GPA
  getGpaRecords(userId: string): Promise<GpaRecord[]>;
  createGpaRecord(record: InsertGpaRecord): Promise<GpaRecord>;
  deleteGpaRecord(id: number): Promise<void>;
  
  // Subscription (Mock)
  updateUserPlan(userId: string, plan: string): Promise<User | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getResources(filters?: { type?: string; level?: string; search?: string }): Promise<Resource[]> {
    let query = db.select().from(resources);
    // Basic filtering would go here, for now just return all and filter in route or client for simple MVP
    // Implementing basic Drizzle filters:
    const conditions = [];
    if (filters?.type) conditions.push(eq(resources.type, filters.type));
    if (filters?.level) conditions.push(eq(resources.level, filters.level));
    // Search is harder with simple Drizzle, skipping for MVP or doing simple ilike if needed
    
    // For now, return all
    return await query.orderBy(desc(resources.createdAt));
  }

  async getResource(id: number): Promise<Resource | undefined> {
    const [resource] = await db.select().from(resources).where(eq(resources.id, id));
    return resource;
  }

  async getTests(): Promise<Test[]> {
    return await db.select().from(tests);
  }

  async getTest(id: number): Promise<Test | undefined> {
    const [test] = await db.select().from(tests).where(eq(tests.id, id));
    return test;
  }

  async getTestQuestions(testId: number): Promise<Question[]> {
    return await db.select().from(questions).where(eq(questions.testId, testId));
  }

  async getHousingListings(): Promise<HousingListing[]> {
    return await db.select().from(housingListings);
  }

  async getAgents(): Promise<Agent[]> {
    return await db.select().from(agents);
  }

  async getGpaRecords(userId: string): Promise<GpaRecord[]> {
    return await db.select().from(gpaRecords).where(eq(gpaRecords.userId, userId));
  }

  async createGpaRecord(record: InsertGpaRecord): Promise<GpaRecord> {
    const [newRecord] = await db.insert(gpaRecords).values(record).returning();
    return newRecord;
  }

  async deleteGpaRecord(id: number): Promise<void> {
    await db.delete(gpaRecords).where(eq(gpaRecords.id, id));
  }

  async updateUserPlan(userId: string, plan: string): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({ subscriptionPlan: plan, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }
}

export const storage = new DatabaseStorage();
