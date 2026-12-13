
import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { beforeEach, describe, it, expect } from "vitest";
import app from "../src/app";
import Event from "../src/models/Event";

const jwtSecret = process.env.JWT_SECRET || "test-secret";

const adminToken = jwt.sign(
  {
    userId: new mongoose.Types.ObjectId().toString(),
    role: "admin",
  },
  jwtSecret,
  { expiresIn: "1h" }
);

const userToken = jwt.sign(
  {
    userId: new mongoose.Types.ObjectId().toString(),
    role: "user",
  },
  jwtSecret,
  { expiresIn: "1h" }
);

const futureDate = new Date();
futureDate.setDate(futureDate.getDate() + 10);

const eventData = {
  eventCode: "TECH2027",
  name: "Technology Conference",
  venue: "Bengaluru",
  category: "Technology",
  date: futureDate.toISOString(),
  price: 500,
  seatsAvailable: 100,
};

beforeEach(async () => {
  const db = mongoose.connection.db;

  if (db) {
    await db.collection("events").deleteMany({});
  }
});

describe("Event Management API", () => {
  // CREATE EVENT
  it("should create an event as an admin", async () => {
    const response = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.event.name).toBe(eventData.name);
  });

  it("should reject duplicate event codes", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    expect(response.status).toBe(409);
  });

  it("should reject event creation by a normal user", async () => {
    const response = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${userToken}`)
      .send(eventData);

    expect(response.status).toBe(403);
  });

  it("should reject event creation without authentication", async () => {
    const response = await request(app)
      .post("/api/events")
      .send(eventData);

    expect(response.status).toBe(401);
  });

  // GET UPCOMING EVENTS
  it("should get upcoming events", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app).get("/api/events");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.events.length).toBeGreaterThan(0);
  });

  // SEARCH EVENTS
  it("should search events by name", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app)
      .get("/api/events/search")
      .query({ name: "Technology" });

    expect(response.status).toBe(200);
    expect(response.body.events.length).toBeGreaterThan(0);
  });

  it("should search events by venue", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app)
      .get("/api/events/search")
      .query({ venue: "Bengaluru" });

    expect(response.status).toBe(200);
    expect(response.body.events.length).toBe(1);
    expect(response.body.events[0].venue).toBe("Bengaluru");
  });

  it("should search events by category", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app)
      .get("/api/events/search")
      .query({ category: "Technology" });

    expect(response.status).toBe(200);
    expect(response.body.events.length).toBe(1);
    expect(response.body.events[0].category).toBe("Technology");
  });

  it("should search events by date range", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const startDate = new Date(futureDate);
    startDate.setDate(startDate.getDate() - 1);

    const endDate = new Date(futureDate);
    endDate.setDate(endDate.getDate() + 1);

    const response = await request(app)
      .get("/api/events/search")
      .query({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      });

    expect(response.status).toBe(200);
    expect(response.body.events.length).toBe(1);
  });

  it("should search events by minimum and maximum price", async () => {
    await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const response = await request(app)
      .get("/api/events/search")
      .query({
        minPrice: 400,
        maxPrice: 600,
      });

    expect(response.status).toBe(200);
    expect(response.body.events.length).toBe(1);
    expect(response.body.events[0].price).toBe(500);
  });

  it("should reject an invalid start date", async () => {
    const response = await request(app)
      .get("/api/events/search")
      .query({ startDate: "invalid-date" });

    expect(response.status).toBe(400);
  });

  it("should reject an invalid minimum price", async () => {
    const response = await request(app)
      .get("/api/events/search")
      .query({ minPrice: -100 });

    expect(response.status).toBe(400);
  });

  it("should reject minimum price greater than maximum price", async () => {
    const response = await request(app)
      .get("/api/events/search")
      .query({
        minPrice: 1000,
        maxPrice: 500,
      });

    expect(response.status).toBe(400);
  });

  // UPDATE EVENT
  it("should update an event as an admin", async () => {
    const created = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const eventId = created.body.event._id;

    const response = await request(app)
      .put(`/api/events/${eventId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ price: 700 });

    expect(response.status).toBe(200);
    expect(response.body.event.price).toBe(700);
  });

  // DELETE EVENT
  it("should delete an event as an admin", async () => {
    const created = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const eventId = created.body.event._id;

    const response = await request(app)
      .delete(`/api/events/${eventId}`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
  });

  // ADD SEATS
  it("should add seats to an event as an admin", async () => {
    const created = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(eventData);

    const eventId = created.body.event._id;

    const response = await request(app)
      .post(`/api/events/${eventId}/seats`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ seats: 50 });

    expect(response.status).toBe(200);
    expect(response.body.event.seatsAvailable).toBe(150);
  });
});
