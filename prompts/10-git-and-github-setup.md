# AI-Assisted Git and GitHub Workflow

**AI Tool Used:** ChatGPT

ChatGPT assisted me in understanding Git commands, resolving Git-related issues, creating commits, and connecting my local project to GitHub.

## 1. Git Repository Initialization

Initialized a Git repository in the project root.

```bash
git init
```

## 2. Git Ignore Configuration

Created a `.gitignore` file to prevent unnecessary and sensitive files from being committed.

Excluded:
- `node_modules/`
- Backend build output.
- `.env` and `.env.test` files.
- Frontend environment files.
- Log files.

Verified ignored files using:

```bash
git check-ignore backend/.env backend/.env.test
```

## 3. Staging Project Files

Added the backend, frontend, and Git ignore configuration.

```bash
git add .gitignore backend frontend
```

Verified staged files:

```bash
git status
```

## 4. Initial Commit

Created the first project commit:

```bash
git commit -m "Initial commit: Event Ticket Booking System" -m "Co-authored-by: ChatGPT <AI@users.noreply.github.com>"
```

## 5. Git Remote Configuration

Connected the local repository to GitHub.

```bash
git remote add origin https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git
```

**Issue:** `error: remote origin already exists.`

**Resolution:**
- Checked the existing remote using `git remote -v`.
- Confirmed the repository URL was already configured.
- Reused the existing remote.

## 6. Pushing the Project

Pushed the main branch to GitHub:

```bash
git branch -M main
git push -u origin main
```

Verified the remote and branch tracking status.

## 7. Documentation and Submission Files

Prepared additional project documentation and resources:
- README.md
- Application screenshots.
- AI usage records