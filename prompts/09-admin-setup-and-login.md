# AI-Assisted Admin Setup and Login

**AI Tool Used:** ChatGPT

During development of the Event Ticket Booking System, I used ChatGPT to implement and troubleshoot admin account creation and role-based access.

## 1. Admin Role Implementation

- Added a role field to the User model.
- Defined two roles: `user` and `admin`.
- Set the default role to `user`.
- Used JWT authentication to identify logged-in users.
- Implemented admin authorization middleware to restrict event management operations.

## 2. Admin Account Creation

Initially, the admin creation command failed because the `createAdmin.ts` file was missing.

**Error:** `ERR_MODULE_NOT_FOUND`

**Debugging and Resolution:**
- Checked the `backend/src/scripts` directory.
- Identified that the directory and script were missing.
- Created the scripts directory.
- Implemented `createAdmin.ts`.
- Added logic to connect to MongoDB, hash the admin password using bcrypt, and create or update the admin account.
- Added environment variables for admin configuration.

Command used:

```bash
npm run admin:create
```

## 3. Admin Login Troubleshooting

**Issue:** Admin login returned an invalid credentials message.

**Debugging and Resolution:**
- Investigated whether the admin account had been created.
- Added console messages to the admin setup script to track execution.
- Checked the required environment variables.
- Reran the admin creation script.
- Verified that the script connected to MongoDB and successfully created or updated the admin account.
- Retested admin login.

## 4. Role-Based Dashboard Navigation

Implemented frontend navigation based on the authenticated user's role:

- Admin users are redirected to `/admin`.
- Normal users are redirected to `/events`.

## 5. Admin Functional Testing