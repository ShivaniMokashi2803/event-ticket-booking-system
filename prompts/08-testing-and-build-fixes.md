# AI-Assisted Debugging and Error Resolution

**AI Tool Used:** ChatGPT

During development of the Event Ticket Booking System, I used ChatGPT to understand errors, investigate possible causes, and work through solutions.

## 1. Backend package.json Error

**Error:** `npm error code ENOENT`

**Cause:** I ran an npm command from the project root, where the backend `package.json` was not present.

**Debugging and Resolution:**
- Checked the current working directory.
- Identified that the command needed to run inside the backend folder.
- Navigated to the correct directory and reran the command.

## 2. Missing Admin Script

**Error:** `ERR_MODULE_NOT_FOUND: Cannot find module ... createAdmin.ts`

**Cause:** The `src/scripts` directory and admin creation script were missing.

**Debugging and Resolution:**
- Checked whether the scripts directory existed.
- Created `backend/src/scripts`.
- Created `createAdmin.ts`.
- Added the admin account creation logic and ran the script again.

## 3. Admin Login Invalid Credentials

**Error:** Invalid credentials during admin login.

**Cause:** The admin account had not been successfully created or configured.

**Debugging and Resolution:**
- Checked the admin creation script.
- Added diagnostic console messages to identify execution progress.
- Verified the environment variables were available.
- Executed the admin creation script again.
- Confirmed successful admin account creation and tested login.

## 4. Frontend Missing File Error

**Error:** Module not found for `MyBookings`.

**Cause:** The component file was missing while it was imported into the application.

**Debugging and Resolution:**
- Checked the frontend pages directory.
- Created the missing `MyBookings.tsx` component.
- Verified the import path and rebuilt the frontend.

## 5. Git Remote Already Exists

**Error:** `error: remote origin already exists.`

**Cause:** The Git repository already had a remote named `origin`.

**Debugging and Resolution:**
- Used `git remote -v` to inspect the existing remote.
- Confirmed the repository URL.
- Used the existing remote to push the project.

## 6. GitHub Temporary Access Restriction

**Issue:** GitHub displayed an unusual activity warning and temporarily restricted access.

**Debugging and Resolution:**
- Avoided repeated push attempts.
- Checked the configured Git remote.
- Retried Git push after access was restored.
- Confirmed the branch was tracking `origin/main`.

## 7. Git Line Ending Warnings

**Warning:** LF would be replaced by CRLF.

**Cause:** Git detected different line-ending conventions between the working environment and repository settings.

**Resolution:**
- Recognized these as warnings rather than build errors.
- Continued staging the files and creating the commit.

## Learning Outcome

Using AI assistance helped me understand error messages, identify incorrect paths and missing files, troubleshoot configuration issues, and verify fixes through terminal commands and application testing.
