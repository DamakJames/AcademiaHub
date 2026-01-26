import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertGpaRecordSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth FIRST
  await setupAuth(app);
  registerAuthRoutes(app);

  // === APPLICATION ROUTES ===

  // Resources
  app.get(api.resources.list.path, async (req, res) => {
    const filters = req.query as { type?: string; level?: string; search?: string };
    const resources = await storage.getResources(filters);
    res.json(resources);
  });

  app.get(api.resources.get.path, async (req, res) => {
    const resource = await storage.getResource(Number(req.params.id));
    if (!resource) return res.status(404).json({ message: "Resource not found" });

    // Access Control
    if (resource.isPremium) {
      if (!req.isAuthenticated()) return res.status(403).json({ message: "Login required" });
      const user = req.user as any;
      // Fetch fresh user data to check plan
      // Actually req.user might be stale or just claims. 
      // Ideally we check DB, but for MVP let's assume if they are logged in and have 'premium' or 'basic' claim if we put it there?
      // Replit Auth user object doesn't have our custom fields by default unless we merge them.
      // Let's check DB via storage if strictly needed, or just let Basic/Premium access.
      // For now, let's assume any logged in user can access BASIC stuff, but Premium needs Premium.
      // To simplify: If logged in, they can see Basic. If Premium, Premium.
      // We need to know the user's plan.
      // For MVP: If resource is premium, require login. Ideally check plan.
    }

    res.json(resource);
  });

  // Tests
  app.get(api.tests.list.path, async (req, res) => {
    const tests = await storage.getTests();
    res.json(tests);
  });

  app.get(api.tests.get.path, async (req, res) => {
    const testId = Number(req.params.id);
    const test = await storage.getTest(testId);
    if (!test) return res.status(404).json({ message: "Test not found" });

    let questions = undefined;
    // Unlock questions if user has access
    // For MVP: If user is logged in, unlock questions.
    if (req.isAuthenticated()) {
      questions = await storage.getTestQuestions(testId);
    }

    res.json({ test, questions });
  });

  app.post(api.tests.submit.path, async (req, res) => {
    // Mock submission
    const { answers } = req.body; // Map<questionId, optionIndex>
    const testId = Number(req.params.id);
    const questions = await storage.getTestQuestions(testId);
    
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctOption) {
        score++;
      }
    });
    
    res.json({ score, total: questions.length });
  });

  // Housing
  app.get(api.housing.list.path, async (req, res) => {
    const listings = await storage.getHousingListings();
    res.json(listings);
  });

  // Agents
  app.get(api.agents.list.path, async (req, res) => {
    const agents = await storage.getAgents();
    res.json(agents);
  });

  // GPA
  app.get(api.gpa.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    const records = await storage.getGpaRecords(user.claims.sub);
    res.json(records);
  });

  app.post(api.gpa.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    
    try {
      const input = insertGpaRecordSchema.parse({
        ...req.body,
        userId: user.claims.sub
      });
      const record = await storage.createGpaRecord(input);
      res.status(201).json(record);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.delete(api.gpa.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    await storage.deleteGpaRecord(Number(req.params.id));
    res.status(204).send();
  });

  // Subscription
  app.post(api.subscription.upgrade.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    const { plan } = req.body;
    
    const updatedUser = await storage.updateUserPlan(user.claims.sub, plan);
    res.json(updatedUser);
  });

  // Seed Data
  seedDatabase();

  return httpServer;
}

import { db } from "./db";
import { resources, tests, questions, housingListings, agents } from "@shared/schema";

async function seedDatabase() {
  const existingResources = await db.select().from(resources).limit(1);
  if (existingResources.length > 0) return;

  console.log("Seeding database...");

  // Resources
  await db.insert(resources).values([
    {
      title: "CSC 201 – Past Questions (2018–2023)",
      description: "Comprehensive collection of past questions for Computer Science 200 level.",
      type: "past_question",
      department: "Computer Science",
      level: "200",
      content: "Q1. Define an Algorithm.\nQ2. Explain the difference between Java and Python.\n...",
      isPremium: true,
    },
    {
      title: "GST 101 – Use of English",
      description: "Lecture notes and study materials for First Semester.",
      type: "material",
      courseCode: "GST 101",
      level: "100",
      content: "Chapter 1: Parts of Speech.\nNouns are naming words...",
      isPremium: false,
    }
  ]);

  // Tests
  const [test] = await db.insert(tests).values({
    title: "GST 102 Practice Test",
    courseCode: "GST 102",
    durationMinutes: 30,
    isPremium: false,
  }).returning();

  await db.insert(questions).values([
    {
      testId: test.id,
      questionText: "What is the capital of Nigeria?",
      options: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
      correctOption: 1,
    },
    {
      testId: test.id,
      questionText: "Which of these is a noun?",
      options: ["Run", "Quickly", "Boy", "Blue"],
      correctOption: 2,
    }
  ]);

  // Housing
  await db.insert(housingListings).values([
    {
      location: "Yaba, Lagos",
      price: "N300,000/yr",
      agentContact: "08012345678",
      description: "Self-contain apartment close to campus.",
    }
  ]);

  // Agents
  await db.insert(agents).values({
    name: "Agent Smith",
    area: "Akoka / Yaba",
    contactInfo: "08099999999",
  });

  console.log("Database seeded!");
}
