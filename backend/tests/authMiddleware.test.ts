
import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import { describe, it, expect } from "vitest";
import {
  authenticateUser,
  authorizeAdmin,
} from "../src/middleware/authMiddleware";

const app = express();

app.get("/protected", authenticateUser, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Access granted",
  });
});

app.get(
  "/admin",
  authenticateUser,
  authorizeAdmin,
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Admin access granted",
    });
  }
);

const jwtSecret = process.env.JWT_SECRET || "test-secret";

const createToken = (role: "user" | "admin") => {
  return jwt.sign(
    {
      userId: "test-user-id",
      role,
    },
    jwtSecret,
    { expiresIn: "1h" }
  );
};

describe("JWT Authentication Middleware", () => {
  it("should reject requests without a token", async () => {
    const response = await request(app).get("/protected");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
      "Authentication token is required"
    );
  });

  it("should reject an invalid token", async () => {
    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
      "Invalid or expired token"
    );
  });

  it("should allow requests with a valid token", async () => {
    const token = createToken("user");

    const response = await request(app)
      .get("/protected")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Access granted");
  });

  it("should reject normal users from admin routes", async () => {
    const token = createToken("user");

    const response = await request(app)
      .get("/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("Admin access required");
  });

  it("should allow admins to access admin routes", async () => {
    const token = createToken("admin");

    const response = await request(app)
      .get("/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Admin access granted");
  });
});
