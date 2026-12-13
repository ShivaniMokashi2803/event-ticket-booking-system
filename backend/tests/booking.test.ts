
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../src/app";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import Event from "../src/models/Event";
import Booking from "../src/models/Booking";

const testSecret = process.env.JWT_SECRET || "test-secret";

const userId = new mongoose.Types.ObjectId().toString();

const userToken = jwt.sign(
  { userId, role: "user" },
  testSecret
);

describe("Booking API", () => {
  let eventId: string;

  beforeEach(async () => {
    await Booking.deleteMany({});
    await Event.deleteMany({});

    const event = await Event.create({
      eventCode: "BOOK101",
      name: "Tech Conference",
      venue: "Bengaluru",
      category: "Technology",
      date: new Date(Date.now() + 86400000),
      price: 500,
      seatsAvailable: 10,
    });

    eventId = event._id.toString();
  });

  // BOOK TICKETS
  describe("POST /api/bookings", () => {
    it("should book tickets successfully", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.booking.quantity).toBe(2);
      expect(response.body.booking.totalPrice).toBe(1000);

      const updatedEvent = await Event.findById(eventId);
      expect(updatedEvent?.seatsAvailable).toBe(8);
    });

    it("should reject booking without authentication", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .send({ eventId, quantity: 2 });

      expect(response.status).toBe(401);
    });

    it("should reject quantity less than 1", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 0 });

      expect(response.status).toBe(400);
    });

    it("should reject quantity greater than available seats", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 11 });

      expect(response.status).toBe(400);
    });

    it("should reject booking for an invalid event ID", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId: "invalid-id", quantity: 2 });

      expect(response.status).toBe(400);
    });

    it("should reject fractional ticket quantities", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 1.5 });

      expect(response.status).toBe(400);
    });

    it("should reject booking for an event that has already started", async () => {
      await Event.findByIdAndUpdate(eventId, {
        date: new Date(Date.now() - 86400000),
      });

      const response = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      expect(response.status).toBe(400);
    });
  });

  // GET MY BOOKINGS
  describe("GET /api/bookings/my-bookings", () => {
    it("should get bookings for the logged-in user", async () => {
      await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const response = await request(app)
        .get("/api/bookings/my-bookings")
        .set("Authorization", `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.bookings).toHaveLength(1);
      expect(response.body.bookings[0].quantity).toBe(2);
    });

    it("should reject requests without authentication", async () => {
      const response = await request(app)
        .get("/api/bookings/my-bookings");

      expect(response.status).toBe(401);
    });

    it("should not show another user's bookings", async () => {
      await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const anotherUserToken = jwt.sign(
        {
          userId: new mongoose.Types.ObjectId().toString(),
          role: "user",
        },
        testSecret
      );

      const response = await request(app)
        .get("/api/bookings/my-bookings")
        .set("Authorization", `Bearer ${anotherUserToken}`);

      expect(response.status).toBe(200);
      expect(response.body.bookings).toHaveLength(0);
    });
  });

  // CANCEL BOOKING
  describe("PATCH /api/bookings/:id/cancel", () => {
    it("should cancel a booking and restore available seats", async () => {
      const bookingResponse = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const bookingId = bookingResponse.body.booking._id;

      const response = await request(app)
        .patch(`/api/bookings/${bookingId}/cancel`)
        .set("Authorization", `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.booking.status).toBe("cancelled");

      const updatedEvent = await Event.findById(eventId);
      expect(updatedEvent?.seatsAvailable).toBe(10);
    });

    it("should reject cancellation by another user", async () => {
      const bookingResponse = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const bookingId = bookingResponse.body.booking._id;

      const anotherUserToken = jwt.sign(
        {
          userId: new mongoose.Types.ObjectId().toString(),
          role: "user",
        },
        testSecret
      );

      const response = await request(app)
        .patch(`/api/bookings/${bookingId}/cancel`)
        .set("Authorization", `Bearer ${anotherUserToken}`);

      expect(response.status).toBe(403);
    });

    it("should reject cancellation without authentication", async () => {
      const response = await request(app)
        .patch(`/api/bookings/${new mongoose.Types.ObjectId()}/cancel`);

      expect(response.status).toBe(401);
    });

    it("should reject cancellation with an invalid booking ID", async () => {
      const response = await request(app)
        .patch("/api/bookings/invalid-id/cancel")
        .set("Authorization", `Bearer ${userToken}`);

      expect(response.status).toBe(400);
    });

    it("should reject cancellation of an already cancelled booking", async () => {
      const bookingResponse = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const bookingId = bookingResponse.body.booking._id;

      await request(app)
        .patch(`/api/bookings/${bookingId}/cancel`)
        .set("Authorization", `Bearer ${userToken}`);

      const secondResponse = await request(app)
        .patch(`/api/bookings/${bookingId}/cancel`)
        .set("Authorization", `Bearer ${userToken}`);

      expect(secondResponse.status).toBe(400);

      const updatedEvent = await Event.findById(eventId);
      expect(updatedEvent?.seatsAvailable).toBe(10);
    });

    it("should reject cancellation after the event has started", async () => {
      const bookingResponse = await request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ eventId, quantity: 2 });

      const bookingId = bookingResponse.body.booking._id;

      await Booking.findByIdAndUpdate(bookingId, {
        eventDate: new Date(Date.now() - 86400000),
      });

      const response = await request(app)
        .patch(`/api/bookings/${bookingId}/cancel`)
        .set("Authorization", `Bearer ${userToken}`);

      expect(response.status).toBe(400);

      const updatedEvent = await Event.findById(eventId);
      expect(updatedEvent?.seatsAvailable).toBe(8);
    });
  });
});
