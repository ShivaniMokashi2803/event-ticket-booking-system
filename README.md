# Event Ticket Booking System

A full-stack web application for browsing events, booking tickets, managing bookings, and administering events.

## Tech Stack

**Frontend**
- React.js
- TypeScript
- Vite
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs

**Testing & Tools**
- Vitest
- Supertest
- Git and GitHub

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse upcoming events.
- Search and filter events by name, venue, category, date and price.
- Book multiple tickets.
- View personal bookings.
- Cancel bookings before the event starts.
- Automatic seat restoration after cancellation.

### Admin Features
- Admin authentication and authorization.
- Create new events.
- Update event details.
- Delete events.
- Add available seats.
- Manage event information.

### Booking Rules
- Ticket quantity must be a positive whole number.
- Users cannot book more tickets than available seats.
- Past events cannot be booked.
- Only the booking owner can cancel a booking.
- Cancelled bookings cannot be cancelled again.
- Booking details preserve event and ticket price snapshots.

## Project Structure

```text
event-ticket-booking-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
├── prompts/
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git
cd event-ticket-booking-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
ADMIN_NAME=Your Admin Name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

Create a separate `.env.test` file with a test database connection and a separate JWT secret.

### 3. Create Admin Account

```bash
npm run admin:create
```

### 4. Start Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a user |
| POST | /auth/login | Login |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | /events | Get upcoming events |
| GET | /events/search | Search and filter events |
| POST | /events | Create an event (Admin) |
| PUT | /events/:id | Update an event (Admin) |
| DELETE | /events/:id | Delete an event (Admin) |
| POST | /events/:id/seats | Add seats (Admin) |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | /bookings | Book tickets |
| GET | /bookings/my-bookings | View my bookings |
| PATCH | /bookings/:id/cancel | Cancel a booking |

Protected endpoints require a JWT bearer token. Admin endpoints additionally require admin authorization.

## Running Tests

From the backend folder:

```bash
npm test
```

Run backend production build:

```bash
npm run build
```

Run frontend production build:

```bash
cd frontend
npm run build
```

## Screenshots

Application screenshots will be added to the `screenshots/` directory.

## My AI Usage

ChatGPT was used as an AI assistance tool during development for:
- Understanding project requirements and breaking down implementation tasks.
- Assistance with backend API development and frontend integration.
- Debugging errors and resolving implementation issues.
- Understanding testing, Git workflows and documentation.

AI assistance was used during development, and the implementation was tested locally. Relevant AI conversation history is maintained in the `prompts/` directory as required by the assessment instructions.

## Author

**Shivani Mokashi**

GitHub: https://github.com/ShivaniMokashi2803
## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Registration Page
![Registration Page](screenshots/register.png)

### Events Dashboard
![Events Dashboard](screenshots/events-dashboard.png)

### Ticket Booking
![Booking Page](screenshots/booking.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)
