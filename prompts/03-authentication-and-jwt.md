ok next
Great! ðŸ˜Š Now let's continue with the registration functionality.

Step 7: Create the User model
First, make sure you're inside:

C:\Users\Hp\event-ticket-booking-system\backend

1. Create the model folder
Inside backend/src, create a folder named:

models
Inside models, create a file named User.ts.

Add this code:


import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;

This model stores user information securely. Passwords will be hashed before saving, and public registration will always assign the user role.

2. Create the authentication controller
Inside backend/src, create a folder named:

controllers
Inside it, create authController.ts.

Add:


import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";

export const registerUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
      return;
    }

    if (typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid input",
      });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

3. Create authentication routes
Inside backend/src, create a folder named routes.

Create a file named authRoutes.ts:


import { Router } from "express";
import { registerUser } from "../controllers/authController";

const router = Router();

router.post("/register", registerUser);

export default router;

4. Connect the route to Express
Open backend/src/app.ts.

Add this import:

import authRoutes from "./routes/authRoutes";

Then add this middleware below app.use(express.json());:

app.use("/api/auth", authRoutes);

Your registration endpoint is now:

POST http://localhost:5000/api/auth/register
Step 8: Run the registration test
In your backend terminal, run:

npm.cmd test

Expected GREEN phase
Your existing registration test should now pass with status 201.

Send me the complete test output. If you get an error, don't change anything yet; share the error so we can fix it before moving to login and JWT authentication.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a `.mjs` extension or set `"type": "module"` in the closest package.json
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

 â¯ tests/auth.test.ts (1 test | 1 failed) 5016ms
   â¯ User Registration API (1)
     Ã— should register a new user successfully 5014ms

âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯ Failed Tests 1 âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯

 FAIL  tests/auth.test.ts > User Registration API > should register a new user successfully
TestTimeoutError: Test timed out in 5000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 â¯ tests/auth.test.ts:7:3
      5|
      6| describe("User Registration API", () => {
      7|   it("should register a new user successfully", async () => {
       |   ^
      8|     const response = await request(app)
      9|       .post("/api/auth/register")

âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[1/1]âŽ¯


 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  20:38:59
   Duration  5.88s (tests 88%, import 10%, transform 1%)

PS C:\Users\Hp\event-ticket-booking-system\backend> 


Worked for 9s
Okay, Shivani! Don't worry. We've created the registration route, but the test is now timing out after 5 seconds.

The most likely issue is the MongoDB test database connection. Our registration controller queries MongoDB, so if the test database isn't connected, the request can remain pending.

Let's diagnose it before changing the registration code.

Step 1: Check backend/tests/setup.ts
Open this file and make sure it contains the following code:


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
  await mongoose.connection.db?.dropDatabase();
});

afterAll(async () => {
  await mongoose.disconnect();
});

Step 2: Increase the test timeout
Open backend/vitest.config.ts.

Add testTimeout inside the test section:

testTimeout: 15000,
hookTimeout: 20000,

Your complete configuration should look like this:


import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./tests/setup.ts"],
    clearMocks: true,
    testTimeout: 15000,
    hookTimeout: 20000,
  },
});

Step 3: Check .env.test
Confirm these things:

The file is inside backend, not the project root.

Its database name is event_ticket_booking_test.

The MongoDB username and password are correct.

Your MongoDB Atlas Network Access allows your current IP address.

Don't share your connection string or password here.

Step 4: Run the test again
From the backend terminal:

npm.cmd test

Send me the new terminal output, especially whether you see:

Connecting to test database...
Test database connected successfully!
We'll use that output to identify the actual problem. The Vite warning can be ignored for now; it isn't causing this timeout.

setup.ts file should be created in backend
Yes! ðŸ˜Š Create setup.ts inside the backend/tests/ folder, not directly inside backend.

Your folder structure should look like this:

event-ticket-booking-system/
â”‚
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”œâ”€â”€ app.ts
â”‚   â”‚   â””â”€â”€ server.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ tests/
â”‚   â”‚   â”œâ”€â”€ auth.test.ts
â”‚   â”‚   â””â”€â”€ setup.ts        â† Create here
â”‚   â”‚
â”‚   â”œâ”€â”€ .env
â”‚   â”œâ”€â”€ .env.test
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ vitest.config.ts
â”‚
â”œâ”€â”€ frontend/
â”œâ”€â”€ prompts/
â””â”€â”€ .gitignore
In VS Code
Expand backend.

Right-click the tests folder.

Select New File.

Name it setup.ts.

Paste the setup code I provided earlier.

Save with Ctrl + S.

Then run npm.cmd test from the backend terminal.

Let me know what output you get!

vitest.config.ts file is not there
No problem! We need to create it manually. ðŸ˜Š

Step 1: Create vitest.config.ts
In VS Code:

Expand the backend folder.

Right-click the backend folder itself (not src or tests).

Select New File.

Enter the exact filename:

vitest.config.ts
Step 2: Paste this code

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./tests/setup.ts"],
    clearMocks: true,
    testTimeout: 15000,
    hookTimeout: 20000,
  },
});

Save with Ctrl + S.

Step 3: Check your folder structure
It should look like this:

backend/
â”‚
â”œâ”€â”€ src/
â”œâ”€â”€ tests/
â”‚   â”œâ”€â”€ auth.test.ts
â”‚   â””â”€â”€ setup.ts
â”‚
â”œâ”€â”€ .env
â”œâ”€â”€ .env.test
â”œâ”€â”€ package.json
â”œâ”€â”€ tsconfig.json
â””â”€â”€ vitest.config.ts
Step 4: Run the test
Open the terminal in the backend folder and execute:

npm.cmd test

Send me the output. We'll fix any remaining MongoDB connection issue before proceeding.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a .mjs extension or set "type": "module" in the closest package.json
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

stderr | tests/auth.test.ts
â—‡ injected env (1) from .env.test

stdout | tests/auth.test.ts
Connecting to test database...

 â¯ tests/auth.test.ts (1 test | 1 skipped) 107ms
   â†“ User Registration API (1)
     â†“ should register a new user successfully

âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯ Failed Suites 1 âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯

 FAIL  tests/auth.test.ts [ tests/auth.test.ts ]
Error: querySrv ENOTFOUND _mongodb._tcp.YOUR_CLUSTER.mongodb.net
âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[1/1]âŽ¯


 Test Files  1 failed (1)
      Tests  1 skipped (1)
   Start at  20:47:27
   Duration  1.05s (setup 46%, import 28%, tests 13%, transform 12%, worker 1%)

PS C:\Users\Hp\event-ticket-booking-system\backend>
Good! We've found the exact problem. ðŸ˜Š

Your test setup is working, but your .env.test file still contains the placeholder:

YOUR_CLUSTER.mongodb.net
That's why MongoDB returns:

querySrv ENOTFOUND _mongodb._tcp.YOUR_CLUSTER.mongodb.net
We need to replace the placeholder with your actual MongoDB Atlas cluster address.

Step 1: Open backend/.env.test
In VS Code, open:

backend â†’ .env.test

You probably have something similar to:

YOUR_MONGODB_CONNECTION_STRING
Step 2: Replace the connection string
Use the same Atlas cluster and database username that successfully connected to your main application.

Your connection string should follow this format:

YOUR_MONGODB_CONNECTION_STRING
Replace YOUR_USERNAME and YOUR_PASSWORD with your actual database credentials.

Important:

Keep the database name event_ticket_booking_test.

If your password contains special characters such as @, encode them in the connection string.

Do not share your password or complete connection string here.

Step 3: Save and run the test
Save the file with Ctrl + S.

Then run:

npm.cmd test

Expected result
You should see:

Connecting to test database...
Test database connected successfully!

Test Files  1 passed
Tests       1 passed
If the test still fails, send me the new error.

One important note: Your test database is separate from your main application database, so the test setup can safely clear its own database before each test. Do not point .env.test to your production database.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a .mjs extension or set "type": "module" in the closest package.json
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

stderr | tests/auth.test.ts
â—‡ injected env (1) from .env.test

stdout | tests/auth.test.ts
Connecting to test database...

stdout | tests/auth.test.ts
Test database connected successfully!

 â¯ tests/auth.test.ts (1 test | 1 failed) 1705ms
   â¯ User Registration API (1)
     Ã— should register a new user successfully 587ms

âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯ Failed Tests 1 âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯

 FAIL  tests/auth.test.ts > User Registration API > should register a new user successfully
MongoServerError: user is not allowed to do action [dropDatabase] on [event_ticket_booking_test.]
 â¯ Connection.sendCommand node_modules/mongodb/src/cmap/connection.ts:563:17
 â¯ Connection.command node_modules/mongodb/src/cmap/connection.ts:636:22
 â¯ Server.command node_modules/mongodb/src/sdam/server.ts:351:21
 â¯ executeOperationWithRetries node_modules/mongodb/src/operations/execute_operation.ts:289:24
 â¯ executeOperation node_modules/mongodb/src/operations/execute_operation.ts:127:12
 â¯ Db.dropDatabase node_modules/mongodb/src/db.ts:420:12
 â¯ tests/setup.ts:25:3
     23|
     24| beforeEach(async () => {
     25|   await mongoose.connection.db?.dropDatabase();
       |   ^
     26| });
     27|

âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[1/1]âŽ¯


 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  20:49:38
   Duration  2.48s (tests 75%, setup 15%, import 8%, transform 2%)

PS C:\Users\Hp\event-ticket-booking-system\backend>
Great! Your MongoDB test database is now connecting successfully. ðŸŽ‰ We've fixed the previous connection issue.

Now we've encountered a permissions issue:

MongoServerError: user is not allowed to do action [dropDatabase]
Your MongoDB user can access the database but doesn't have permission to delete the entire database. We don't need to give it that permission. We'll change our test setup to delete test records instead.

Step 1: Update backend/tests/setup.ts
Open setup.ts and replace the entire code with:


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

Why this change?
dropDatabase() attempts to delete the entire database.

deleteMany({}) deletes only the test records in the users collection.

Your MongoDB user generally has permission to delete records without needing database administrator privileges.

Step 2: Run the test again
In your backend terminal:

npm.cmd test

Expected result
Test database connected successfully!

Test Files  1 passed
Tests       1 passed
The Vite warning can still be ignored.

Send me the new output. Once registration passes, we'll add tests for duplicate email, invalid input, and login before moving further into the authentication system.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a .mjs extension or set "type": "module" in the closest package.json
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

stderr | tests/auth.test.ts
â—‡ injected env (1) from .env.test

stdout | tests/auth.test.ts
Connecting to test database...

stdout | tests/auth.test.ts
Test database connected successfully!

 âœ“ tests/auth.test.ts (1 test) 2279ms
   âœ“ User Registration API (1)
     âœ“ should register a new user successfully 1059ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  20:50:50
   Duration  3.14s (tests 77%, setup 12%, import 8%, transform 3%)

PS C:\Users\Hp\event-ticket-booking-system\backend>
Excellent, Shivani!! ðŸŽ‰ Your registration API is now working, and your first backend test has passed.

GREEN phase achieved
Test Files  1 passed
Tests       1 passed
Your MongoDB test connection is also working correctly. The Vite warning is harmless for now.

Step 9: Strengthen registration tests
Before moving to login, let's test more registration scenarios. This is important for demonstrating proper TDD and handling edge cases in your assessment.

Open backend/tests/auth.test.ts and replace its contents with:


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

Run all registration tests
In your backend terminal:

npm.cmd test

Expected: 5 tests passed
These tests check:

Successful registration.

Duplicate email rejection.

Missing field validation.

Password length validation.

Password hashing.

Once all five pass, we'll implement login with JWT authentication and test both successful and unsuccessful login attempts.
