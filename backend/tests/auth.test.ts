
import { describe, it, expect } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../src/app";
import User from "../src/models/User";

describe("User Registration API", () => {
  it("should register a new user successfully", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "shivani.test@example.com",
        password: "TestPassword123",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "User registered successfully"
    );
  });

  it("should reject duplicate email addresses", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "duplicate@example.com",
        password: "TestPassword123",
      });

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Another User",
        email: "duplicate@example.com",
        password: "TestPassword123",
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      "Email is already registered"
    );
  });

  it("should reject registration with missing fields", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        email: "missing@example.com",
        password: "TestPassword123",
      });

    expect(response.status).toBe(400);
  });

  it("should reject passwords shorter than 8 characters", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "short@example.com",
        password: "123",
      });

    expect(response.status).toBe(400);
  });

  it("should store the password as a hash", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "hash@example.com",
        password: "TestPassword123",
      });

    const user = await User.findOne({
      email: "hash@example.com",
    }).select("+password");

    expect(user).not.toBeNull();
    expect(user!.password).not.toBe("TestPassword123");

    const passwordMatches = await bcrypt.compare(
      "TestPassword123",
      user!.password
    );

    expect(passwordMatches).toBe(true);
  });
});

describe("User Login API", () => {
  it("should login successfully with valid credentials", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "login@example.com",
        password: "TestPassword123",
      });

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "login@example.com",
        password: "TestPassword123",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBeDefined();
  });

  it("should reject an incorrect password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Shivani",
        email: "wrongpass@example.com",
        password: "TestPassword123",
      });

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "wrongpass@example.com",
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
  });

  it("should reject an unregistered email", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "unknown@example.com",
        password: "TestPassword123",
      });

    expect(response.status).toBe(401);
  });
});
