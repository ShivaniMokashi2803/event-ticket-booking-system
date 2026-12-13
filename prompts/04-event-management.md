Step 10: Write login tests (RED phase)
Open backend/tests/auth.test.ts.

Keep all five registration tests. Add the following code at the bottom:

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

Step 11: Run the tests
In your backend terminal:
npm.cmd test
The login tests should fail because we haven't implemented the login endpoint yet. That's our expected RED phase.
Step 12: Check your dependencies
Before implementing JWT, run:
npm.cmd list bcryptjs jsonwebtoken
Both packages should appear in the output.

Send me the test output and dependency check. Then we'll implement login, generate JWT tokens, and verify that passwords are checked securely.
This might also interest you.
Ad
Ad options
Learn more

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd list bcryptjs jsonwebtoken
backend@1.0.0 C:\Users\Hp\event-ticket-booking-system\backend
├── bcryptjs@3.0.3
└── jsonwebtoken@9.0.3

PS C:\Users\Hp\event-ticket-booking-system\backend>
Perfect! Both authentication dependencies are installed. ✅
- bcryptjs@3.0.3 – securely hashes and verifies passwords.
- jsonwebtoken@9.0.3 – creates and verifies JWT tokens.
Now, have you added the three login tests to backend/tests/auth.test.ts and run npm.cmd test?

Please send me that test output first. We need to confirm the login tests fail because the login route is missing (RED phase), before implementing it.

PS C:\Users\Hp\event-ticket-booking-system\backend> npm.cmd test

> backend@1.0.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a .mjs extension or set "type": "module" in the closest package.json
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.1.2 C:/Users/Hp/event-ticket-booking-system/backend

stderr | tests/auth.test.ts
◇ injected env (1) from .env.test

stdout | tests/auth.test.ts
Connecting to test database...

stdout | tests/auth.test.ts
Test database connected successfully!

 ❯ tests/auth.test.ts (8 tests | 3 failed) 4971ms
   ✓ User Registration API (5)
     ✓ should register a new user successfully 985ms
     ✓ should reject duplicate email addresses 645ms
     ✓ should reject registration with missing fields 110ms
     ✓ should reject passwords shorter than 8 characters 100ms
     ✓ should store the password as a hash 834ms
   ❯ User Login API (3)
     × should login successfully with valid credentials 540ms
     × should reject an incorrect password 532ms
     × should reject an unregistered email 94ms

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/auth.test.ts > User Login API > should login successfully with valid credentials
AssertionError: expected 404 to be 200 // Object.is equality

- Expected
+ Received

- 200
+ 404

 ❯ tests/auth.test.ts:113:29
    111|       });
    112|
    113|     expect(response.status).toBe(200);
       |                             ^
    114|     expect(response.body.success).toBe(true);
    115|     expect(response.body.token).toBeDefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  tests/auth.test.ts > User Login API > should reject an incorrect password
AssertionError: expected 404 to be 401 // Object.is equality

- Expected
+ Received

- 401
+ 404

 ❯ tests/auth.test.ts:134:29
    132|       });
    133|
    134|     expect(response.status).toBe(401);
       |                             ^
    135|   });
    136|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  tests/auth.test.ts > User Login API > should reject an unregistered email
AssertionError: expected 404 to be 401 // Object.is equality

- Expected
+ Received

- 401
+ 404

 ❯ tests/auth.test.ts:145:29
    143|       });
    144|
    145|     expect(response.status).toBe(401);
       |                             ^
    146|   });
    147| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  20:54:12
   Duration  5.83s (tests 89%, setup 6%, import 3%, transform 2%)
Perfect! 🎉 This is exactly the RED phase we wanted.

Your test results confirm:
Registration tests
5 passed
Login tests
3 failed
The login endpoint currently returns 404 because we haven't implemented it. All three tests are detecting the missing functionality correctly.
Now let's implement login and JWT token generation.
Step 11: Implement the login controller
1. Update backend/src/controllers/authController.ts
Keep your existing registerUser function. Add the following imports at the top:
import jwt from "jsonwebtoken";
Then add this function below registerUser:

export const loginUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      jwtSecret,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

This function:
- Finds the registered user.
- Compares the entered password with the stored hash.
- Rejects incorrect credentials.
- Generates a JWT token valid for one day.
- Returns the user details without exposing the password.
2. Update backend/src/routes/authRoutes.ts
Replace its contents with:

import { Router } from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/authController";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;

3. Add JWT secret to your environment files
Open both:
- backend/.env
- backend/.env.test
Add a separate secret to each file:
JWT_SECRET=your_long_random_secret_here
Use a different, long random secret in each file. Do not use the example literally or share your actual secrets.
4. Run all tests
From the backend terminal:
npm.cmd test
Expected: 8 tests passed
You should now have five passing registration tests and three passing login tests.
5. Check TypeScript compilation
After the tests pass, run:
npm.cmd run build
Send me both outputs. If TypeScript reports an error, we'll fix it before moving to JWT-protected routes.

import jwt from "jsonwebtoken";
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

Keep your existing registerUser function exactly as it is. I've added only the loginUser function below it.

Replace your complete authController.ts with this:

import jwt from "jsonwebtoken";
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

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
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

// LOGIN USER
export const loginUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      jwtSecret,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

Next: Make sure authRoutes.ts imports and registers loginUser, and add JWT_SECRET to both .env and .env.test. Then run npm.cmd test.

one jwt secret is there below that we should add
Yes! If JWT_SECRET is already present in your .env file, don't add another one.

Just make sure:
1. In backend/.env, keep the existing JWT_SECRET.
2. In backend/.env.test, add a separate JWT_SECRET with a different random value.
For example, use different long random secrets in each file. Don't share them here.

After that, save both files and run this from the backend folder:
npm.cmd test