import { type User, type InsertUser, type Waitlist, type InsertWaitlist, waitlist } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createWaitlistEntry(entry: InsertWaitlist): Promise<Waitlist>;
  getAllWaitlistEntries(): Promise<Waitlist[]>;
  getWaitlistCount(): Promise<number>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private waitlistEntries: Map<string, Waitlist>;

  constructor() {
    this.users = new Map();
    this.waitlistEntries = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createWaitlistEntry(entry: InsertWaitlist): Promise<Waitlist> {
    const id = randomUUID();
    const row: Waitlist = { ...entry, id, createdAt: new Date() };
    this.waitlistEntries.set(id, row);
    return row;
  }

  async getAllWaitlistEntries(): Promise<Waitlist[]> {
    return Array.from(this.waitlistEntries.values());
  }

  async getWaitlistCount(): Promise<number> {
    return this.waitlistEntries.size;
  }
}

export class DbStorage implements IStorage {
  private mem: MemStorage;

  constructor() {
    this.mem = new MemStorage();
  }

  async getUser(id: string) { return this.mem.getUser(id); }
  async getUserByUsername(username: string) { return this.mem.getUserByUsername(username); }
  async createUser(user: InsertUser) { return this.mem.createUser(user); }

  async createWaitlistEntry(entry: InsertWaitlist): Promise<Waitlist> {
    const [row] = await db.insert(waitlist).values(entry).returning();
    return row;
  }

  async getAllWaitlistEntries(): Promise<Waitlist[]> {
    return db.select().from(waitlist).orderBy(waitlist.createdAt);
  }

  async getWaitlistCount(): Promise<number> {
    const [{ count }] = await db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(waitlist);
    return count;
  }
}

export const storage: IStorage = process.env.DATABASE_URL
  ? new DbStorage()
  : new MemStorage();
