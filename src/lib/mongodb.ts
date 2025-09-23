// src/lib/mongodb.ts
import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable in .env.local");
}

let client: MongoClient | null = null;
let db: Db | null = null;

export async function getDatabase(): Promise<Db> {
  try {
    if (!client) {
      client = new MongoClient(uri as string);
      await client.connect();
      db = client.db("potfury");
    }
    if (!db) {
      throw new Error("Failed to connect to PotFury database. Check MongoDB URI, network, and database existence.");
    }
    return db;
  } catch (error: unknown) {
    // Optionally consolidate known failure causes for even more helpful logging
    const message = (error instanceof Error) ? error.message : String(error);
    console.error('MongoDB getDatabase() error:', message);
    throw new Error("Could not connect to MongoDB: " + message);
  }
}
