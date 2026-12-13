# AI-Assisted Frontend Setup and Integration

**AI Tool Used:** ChatGPT

ChatGPT assisted me in setting up the React frontend, connecting it with the backend REST APIs, and resolving frontend integration issues.

## 1. React Project Setup

Created the frontend using Vite with the React TypeScript template.

```bash
npm create vite@latest frontend -- --template react-ts
```

Selected Oxlint during the setup process and enabled Vite DevTools.

Installed the required dependencies:

```bash
npm install axios react-router-dom
```

## 2. Frontend Structure

Organized the frontend into reusable pages and services.

Main components and files:

- `src/pages/Register.tsx` – User registration.
- `src/pages/Login.tsx` – User login.
- `src/pages/Events.tsx` – Events dashboard and search.
- `src/pages/Booking.tsx` – Ticket booking.
- `src/pages/MyBookings.tsx` – User booking history and cancellation.
- `src/pages/Admin.tsx` – Admin event management.
- `src/services/api.ts` – Backend API configuration.
- `src/App.tsx` – Application routing.

## 3. API Integration

Configured Axios to communicate with the Express backend.

- Set the backend API base URL.
- Added an Axios request interceptor.
- Retrieved the JWT token from local storage.
- Attached the token to protected API requests using the Bearer authorization header.

## 4. Application Routing

Used React Router DOM to configure navigation between:

- Registration
- Login
- Events dashboard
- Ticket booking
- My Bookings
- Admin dashboard

Configured role-based navigation after login:
- Normal users navigate to the events dashboard.
- Admin users navigate to the admin dashboard.

## 5. Frontend Functionalities

Implemented the following features:

