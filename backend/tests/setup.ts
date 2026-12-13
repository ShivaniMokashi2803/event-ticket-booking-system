
import dotenv from "dotenv";
import mongoose from "mongoose";
import { beforeAll, beforeEach, afterAll } from "vitest";

dotenv.config({ path: ".env.test" });

beforeAll(async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error("Test database URI is missing");
  }

  console.log("Connecting to test database...");

  await mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log("Test database connected successfully!");
});

beforeEach(async () => {
  const db = mongoose.connection.db;

  if (db) {
    await db.collection("users").deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
});
