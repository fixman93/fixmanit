import "server-only";
import mongoose from "mongoose";
import { env } from "@/lib/env";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongoose = globalThis as unknown as { __mongoose?: MongooseCache };
const cache: MongooseCache = globalForMongoose.__mongoose ?? { conn: null, promise: null };
globalForMongoose.__mongoose = cache;

mongoose.set("strictQuery", true);

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not configured.");
    this.name = "DatabaseNotConfiguredError";
  }
}

/**
 * Returns a cached Mongoose connection. The connection is reused across hot
 * reloads in development and across invocations of a warm serverless function.
 */
export async function connectDb(): Promise<typeof mongoose> {
  if (cache.conn && mongoose.connection.readyState === 1) return cache.conn;

  const uri = env.mongoUri;
  if (!uri) throw new DatabaseNotConfiguredError();

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(uri, {
        dbName: env.mongoDb,
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 8000,
        autoIndex: true, // idempotent; ensures unique + TTL indexes exist
      })
      .catch((error: unknown) => {
        cache.promise = null;
        throw error;
      });
  }
  cache.conn = await cache.promise;
  return cache.conn;
}

/**
 * Runs a public read against the database, returning `fallback` when the
 * database is not configured or unreachable. Public pages must never crash
 * because of a database outage; they degrade to defaults instead.
 */
export async function safeQuery<T>(fn: () => Promise<T>, fallback: T, label: string): Promise<T> {
  return (await tryQuery(fn, fallback, label)).data;
}

/**
 * Like safeQuery, but also reports whether the value came from a failed query.
 * Cached functions use `failed` to shorten their cache lifetime so a transient
 * outage is not cached for long.
 */
export async function tryQuery<T>(
  fn: () => Promise<T>,
  fallback: T,
  label: string,
): Promise<{ data: T; failed: boolean }> {
  if (!env.mongoUri) return { data: fallback, failed: false };
  try {
    await connectDb();
    return { data: await fn(), failed: false };
  } catch (error) {
    console.error(`[db] ${label} failed:`, error instanceof Error ? error.message : error);
    return { data: fallback, failed: true };
  }
}
