# AI-Assisted Backend Setup and Configuration

**AI Tool Used:** ChatGPT

ChatGPT assisted me in setting up the backend using Node.js, Express, TypeScript, and MongoDB, configuring dependencies, and organizing the REST API structure.

## 1. Backend Project Setup

Created the backend project and initialized npm.

```bash
mkdir backend
cd backend
npm init -y
```

Configured TypeScript and installed the required dependencies.

## 2. Dependencies Installation

Installed the main backend dependencies:

```bash
npm install express mongoose dotenv cors helmet
```

Installed development dependencies:

```bash
npm install -D typescript tsx @types/node @types/express @types/cors vitest supertest @types/supertest
```

Installed authentication dependencies:

```bash
npm install bcryptjs jsonwebtoken
npm install -D @types/jsonwebtoken
```

## 3. TypeScript Configuration

Configured TypeScript using `tsconfig.json` with:

- ES2022 target.
- Node16 module system and resolution.
- Strict type checking.
- `src` as the source directory.
- `dist` as the build output directory.

## 4. Backend Project Structure

Organized the backend into separate modules:

- `src/config/` – Database configuration.
- `src/controllers/` – API business logic.
- `src/middleware/` – Authentication and authorization.
- `src/models/` – MongoDB schemas.
- `src/routes/` – API routes.
- `src/scripts/` – Admin account creation script.
- `tests/` – Automated test cases.

## 5. MongoDB Configuration

Connected the backend to MongoDB using Mongoose.

Configured environment variables in `.env`:

- `MONGODB_URI`
- `JWT_SECRET`
- `PORT`
- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Kept environment files out of Git using `.gitignore`.

## 6. Express Server Configuration

Configured Express with:

- JSON request parsing.
- CORS.
- Helmet security middleware.
- Authentication routes.
- Event routes.
- Booking routes.
- Health-check endpoint.

## 7. NPM Scripts

Configured scripts in `package.json` for development, production builds, server startup, testing, and admin creation.

```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "test": "vitest run",
  "test:watch": "vitest",
  "admin:create": "tsx src/scripts/createAdmin.ts"
}
```

## Learning Outcome

I learned how to configure a TypeScript backend, install and manage npm dependencies, organize an Express application, connect MongoDB using Mongoose, configure environment variables, and prepare the backend for authentication, event management, booking, and automated testing.
