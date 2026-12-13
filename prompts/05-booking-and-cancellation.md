xcellent! 🎉 The JWT middleware compiles successfully.

Now we'll test it before using it in protected routes.
Step 4: Create middleware tests
Inside backend/tests/, create a new file:

authMiddleware.test.ts

Your structure:
backend/
└── tests/
    ├── setup.ts
    ├── auth.test.ts
    └── authMiddleware.test.ts
We'll test these cases:
1. Reject a request without a token (401).
2. Reject an invalid token (401).
3. Allow a request with a valid token.
4. Reject a normal user trying to access an admin route (403).
5. Allow an admin to access an admin route.
Create the file first. I'll give you the test code next, then we'll run it and implement anything needed based on the results.

next
Let's write the tests for your JWT middleware.
Step 5: Add test code
Open backend/tests/authMiddleware.test.ts and paste this complete code:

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

Step 6: Run the tests
In your backend terminal, execute:
npm.cmd test
You should now see the 8 authentication tests and 5 middleware tests.

Send me the output. We'll fix any failures before moving forward.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a .mjs extension or set "type": "module" in the closest package.json
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

stderr | tests/authMiddleware.test.ts
◇ injected env (2) from .env.test

stderr | tests/auth.test.ts
◇ injected env (2) from .env.test

stdout | tests/authMiddleware.test.ts
Connecting to test database...

stdout | tests/auth.test.ts
Connecting to test database...

stdout | tests/authMiddleware.test.ts
Test database connected successfully!

stdout | tests/auth.test.ts
Test database connected successfully!

 ✓ tests/authMiddleware.test.ts (5 tests) 1591ms
 ✓ tests/auth.test.ts (8 tests) 5168ms
   ✓ User Registration API (5)
     ✓ should register a new user successfully 936ms
     ✓ should reject duplicate email addresses 541ms
     ✓ should store the password as a hash 637ms
   ✓ User Login API (3)
     ✓ should login successfully with valid credentials 764ms
     ✓ should reject an incorrect password 736ms

 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  21:04:08
   Duration  6.09s (tests 83%, setup 9%, import 6%, transform 2%)

PS C:\Users\Hp\event-ticket-booking-system\backend>
Excellent! 🎉 All 13 tests are passing.
Current test results
All passed
Registration and Login
8/8
JWT Middleware
5/5
13 / 13
Passing tests
Next: Event Management API
Now we'll start the main event-booking functionality using TDD.

First, create a new file:

backend/tests/event.test.ts

We'll write tests for:
1. Creating an event.
2. Rejecting duplicate event codes.
3. Getting all upcoming events.
4. Searching events by name, venue, category, date and price.
5. Updating event details.
6. Deleting an event.
7. Adding seats to an event.
Important: We'll write and run the tests first, then implement the Event model and API to make them pass.

Create event.test.ts and tell me when it's ready.
Excellent! 32/32 tests passed
 and your TypeScript production build completed successfully.

Your backend now has:
Module	Tests passed
Authentication	8
Authentication middleware	5
Event management	9
Ticket booking	5
My Bookings	2
Booking cancellation	3
Total	32/32

The Vite configuration warning is harmless; it did not affect the tests or build.