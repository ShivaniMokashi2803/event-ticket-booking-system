
Event Ticket Booking System Incubyte Assessment.pdf
PDF
Shivani, I've reviewed the complete Incubyte â€“ TDD Kata: Event Ticket Booking System assessment (4 pages).

This is a proper full-stack engineering assignment, not just a frontend project. Incubyte is evaluating your ability to build a working application, write tests using TDD, manage a database, maintain clean Git history, and explain your technical decisions.

Our objective is to submit a complete, working, well-tested project that demonstrates your own development skills and gives you a strong chance of progressing to the HR interview.

Event Ticket Booking System Incubyte Assessment.pdf
1. What Incubyte expects
Mandatory requirements
Area

Requirements

Frontend

React, HTML5, CSS3, Tailwind

Backend

Node.js/TypeScript, Python, or Ruby

Database

PostgreSQL, MongoDB, or SQLite

Authentication

Registration, login, JWT

Events

Create, view, search, update, delete

Bookings

Book tickets, view bookings, cancel

Authorization

Admin and normal user roles

Testing

TDD, meaningful test coverage

Git

Frequent commits with clear messages

Documentation

Detailed README and AI usage

2. My recommended technology stack
Considering your existing experience with React, Node.js, Express, MongoDB, and REST APIs, I recommend:

React Logo, Interactive, JavaScript, Web Development, Library PNG
Frontend: React + Tailwind CSS

Responsive SPA, React Router, Axios

ðŸš€ Express.js Cheatsheet: Beginner to Advanced Guide (with Best Practices) | by Prathamesh Malode | Medium
Backend: Node.js + Express + TypeScript

REST APIs, validation, JWT, role-based access

Top 8 MongoDB GUIs to Use in 2025 (Free and Paid)| Hevo Data
Database: MongoDB Atlas

Persistent storage, Mongoose schemas

Test Component Rendering with Jest and Testing Library | egghead.io
Testing: Jest + Supertest

Backend unit and API integration tests

Self-hosted Runner
Version Control: Git + GitHub

TDD commit history and AI co-authorship

This stack is suitable for the assessment and lets you demonstrate skills you've already worked with.

3. Features we must implement
These are the important functional requirements from pages 1â€“2.

A. Authentication

User registration.

User login.

JWT-based authentication.

Admin and regular user roles.

Protected routes.

B. Event management

Method

Endpoint

Purpose

POST

/api/events

Create event (Admin)

GET

/api/events

List upcoming events

GET

/api/events/search

Search and filter events

PUT

/api/events/:id

Update event (Admin)

DELETE

/api/events/:id

Delete event (Admin)

POST

/api/events/:id/add-seats

Add seats (Admin)

C. Ticket booking

Method

Endpoint

Purpose

POST

/api/events/:id/book

Book tickets

GET

/api/bookings/me

View personal bookings

POST

/api/bookings/:id/cancel

Cancel booking

D. Business logic â€” extremely important

We must correctly handle all these scenarios:

Duplicate event codes must be rejected.

Ticket quantity must be a whole number of at least 1.

Users cannot book more tickets than available seats.

Past events cannot be booked.

Successful bookings must save the ticket price at booking time.

Only the booking owner can cancel.

Cancellation is allowed only before the event starts.

Cancellation must restore the seats.

A booking cannot be cancelled twice.

One particularly important engineering detail: seat deduction and booking creation must be handled safely so simultaneous booking requests cannot oversell an event. We'll use atomic database updates and appropriate transaction handling.

Event Ticket Booking System Incubyte Assessment.pdf
4. Project architecture
This is the folder structure I recommend:


event-ticket-booking/
â”‚
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ validators/
â”‚   â”‚   â”œâ”€â”€ utils/
â”‚   â”‚   â””â”€â”€ app.ts
â”‚   â”œâ”€â”€ tests/
â”‚   â”‚   â”œâ”€â”€ auth/
â”‚   â”‚   â”œâ”€â”€ events/
â”‚   â”‚   â””â”€â”€ bookings/
â”‚   â””â”€â”€ package.json
â”‚
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ context/
â”‚   â”‚   â”œâ”€â”€ hooks/
â”‚   â”‚   â”œâ”€â”€ layouts/
â”‚   â”‚   â””â”€â”€ App.tsx
â”‚   â””â”€â”€ package.json
â”‚
â”œâ”€â”€ prompts/
â”œâ”€â”€ screenshots/
â”œâ”€â”€ README.md
â””â”€â”€ .gitignore
5. UI design we should target
I recommend a modern event-booking platform with a professional appearance rather than a basic college-project interface.

Event Ticket Booking - Web App by Prasiddh Chauhan on Dribbble
Event dashboard

Event cards, categories and search.
Animal Fundraising Platform: Raise for Animal Rescue & Shelters
Event details

Event information and ticket selection.
Myday | Devpost
My bookings

Booking status and cancellation.
Event Management Software for Conferences and Events
Admin dashboard

Create events, manage seats and bookings.
These are design references, not additional requirements.

6. TDD and Git strategy
Important evaluation criteria
Incubyte explicitly expects a Red-Green-Refactor development pattern in your commit history.

Our development cycle:

RED
Write a failing test

Write a test for the required functionality before implementing it.
GREEN
Implement the minimum code

Make the test pass.
REFACTOR
Improve the code

Improve readability and structure without breaking tests.
Example commit sequence:

chore: Initialize fresh project
test: Add user registration tests
feat: Implement user registration
test: Add authentication tests
feat: Implement JWT authentication
test: Add event creation tests
feat: Implement event management
test: Add ticket booking tests
feat: Implement ticket booking
test: Add cancellation tests
feat: Implement booking cancellation
test: Add event search tests
feat: Implement event search
Because Incubyte requires AI co-authorship on commits where AI was used, we'll also follow its specified co-author trailer format.

7. Submission checklist
According to pages 3â€“4, your submission must include:


Fresh GitHub repository created specifically for this assessment.

First commit dated after receiving the assessment.

Complete working frontend and backend.

Database integration.

Authentication and authorization.

Meaningful automated test suite and test report.

Comprehensive README with setup instructions.

Screenshots of the application.

Mandatory README section titled My AI Usage.

Complete, unedited AI conversation history in the prompts/ folder, or public share links.

AI co-author trailers on applicable commits.

Optional live deployment for additional brownie points.
Important: Incubyte specifically warns that summarized or edited AI conversation history may lead to rejection. We should preserve the original exported conversations, not create a shortened substitute. 
Event Ticket Booking System Incubyte Assessment.pdf

8. Let's start building
Before we begin, I need just one detail:

What is the submission deadline given by Incubyte?

My recommended stack is React + Tailwind + Node.js + Express + TypeScript + MongoDB Atlas.

We'll build this in stages, test each feature, and make sure you understand the code well enough to defend it in the technical and HR interview. Don't worry if you need help with individual coding steps â€” we'll work through them together. ðŸš€

give me from first step by step how to do tis project
Absolutely, Shivani! We'll build the Incubyte Event Ticket Booking System from zero, step by step, starting with project setup and ending with GitHub submission and interview preparation.

I'll guide you like we're developing the project together. You don't need to complete everything at once. We'll finish one stage, verify that it works, and then move to the next.

Project: Event Ticket Booking System
VIBEUP - Event Management Web Application by Dulmini Abeyweera on Dribbble
Full-stack project
TDD approach
React + Node.js
Our complete development roadmap
We'll follow this order:

Environment setup

Install/check Node.js, Git, VS Code and MongoDB Atlas.

Create a fresh project

Set up GitHub repository and frontend/backend folders.

Backend development

Express server, MongoDB connection, models and API structure.

Authentication

Registration, login, password hashing, JWT and user roles.

Event management

Create, update, delete, list and search events.

Ticket booking

Book tickets, manage available seats and save booking records.

Cancellation

Cancel bookings, restore seats and enforce ownership rules.

Frontend development

React pages, Tailwind styling, dashboard, forms and navigation.

Frontend-backend integration

Connect all React pages to the REST APIs.

Testing and improvements

Unit tests, integration tests, edge cases and TDD verification.

GitHub and deployment

Commits, README, screenshots, AI usage documentation and deployment.

Final assessment review

Verify every Incubyte requirement and prepare for interview questions.

STEP 1 â€” Set up your development environment
We'll use the following technology stack throughout the project.

Technology

Purpose

React + Vite

Frontend

Tailwind CSS

UI styling

Node.js

Backend runtime

Express.js

REST API

TypeScript

Programming language

MongoDB Atlas

Database

Mongoose

Database integration

JWT

Authentication

Jest + Supertest

Backend testing

Git + GitHub

Version control

1.1 Check installed software
Since you're using Windows, open VS Code.

Open VS Code.

Select Terminal from the top menu.

Click New Terminal.

Make sure the terminal is PowerShell.

Run these commands one by one:

Check Node.js

node -v

Check npm

npm -v

Check Git

git --version

Check VS Code

code --version

Expected output example

v22.x.x
10.x.x
git version 2.x.x
These are examples, not mandatory exact versions. Use a supported Node.js LTS release.

If any command says it is not recognized, we'll fix that before proceeding.

1.2 Check your required accounts
Make sure you have:


VS Code installed.

Node.js installed.

Git installed.

GitHub account.

MongoDB Atlas account.
Useful websites:

Node.js

Git

VS Code

GitHub

MongoDB Atlas

You don't need to create the database or configure GitHub yet. We'll do those in the appropriate steps.

1.3 Our project folder
We'll eventually create this structure:

event-ticket-booking/
    backend/
    frontend/
    prompts/
    screenshots/
    README.md
    .gitignore
Important: Incubyte requires a completely fresh repository, with the first commit created after receiving the assessment. Don't reuse an old project repository.

We'll also preserve our actual AI conversation history in prompts/, as required by the assessment.

Your first task
Let's complete only Step 1 first.

Step 1 â€” Environment verification

1. Node.js version

Example: v22.15.0
2. npm version

Example: 10.9.2
3. Git version

Example: git version 2.50.0
4. VS Code installed?



Yes

No
5. MongoDB Atlas account?



Yes

No
My approach: I'll provide the exact commands, explain where to execute them, tell you what output to expect, and help debug any errors. We won't skip testing or simply copy a huge amount of code without understanding it.

Let's build this properly and aim for that Incubyte shortlist! ðŸš€

PS C:\Users\Hp> node -v
v26.13.0
PS C:\Users\Hp> npm -v
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at 
https:/go.microsoft.com/fwlink/?LinkID=135170.
At line:1 char:1
+ npm -v
+ ~~~
    + CategoryInfo          : SecurityError: (:) [], PSSecurityException
    + FullyQualifiedErrorId : UnauthorizedAccess
PS C:\Users\Hp> git --version
git version 2.56.0.windows.4
PS C:\Users\Hp> code --version
1.143.1
e646868227c3e3a9e3f24277c8c7220be42c0be7
x64
PS C:\Users\Hp>
Great, Shivani! Your environment is almost ready. ðŸŽ‰

I've checked your outputs:

Software

Installed version

Status

Node.js

v26.13.0

Working

npm

Not verified yet

PowerShell issue

Git

2.56.0

Working

VS Code

1.143.1

Working

The npm error is not an installation problem. PowerShell is blocking the npm.ps1 script because of its execution policy.

Step 1.1 â€” Fix the npm issue
Easiest solution (recommended):

In the same VS Code PowerShell terminal, execute:

npm.cmd -v

This bypasses the blocked PowerShell script and directly runs npm.

You should see an npm version number.

If that works, we can continue without changing your system's execution policy.

Step 1.2 â€” Verify npm and Node.js together
Run:

node -v
npm.cmd -v

Both commands should display version numbers.

Step 1.3 â€” Configure Git
Run these commands:

git config --global user.name "Your Name"

git config --global user.email "your-github-email@example.com"

Replace these with your actual GitHub username/name and GitHub-associated email.

Verify:

git config --global --list

Your next task

Run these three commands and send me the output:

npm.cmd -v
node -v
git config --global --list

Next milestone
Once verified, we'll create your fresh GitHub repository and initialize the Event Ticket Booking System project.

One step at a time. I want your setup to be correct before we start writing application code. ðŸš€

git config --global user.email "your-github-email@example.com" github username means mine is ShivaniMokashi2803
Yes! ShivaniMokashi2803 is your GitHub username. ðŸ˜Š

But Git requires two separate details:

1. Git username (commit author name)

You can use your actual name:

git config --global user.name "Shivani Mokashi"

2. Git email

Use the email associated with your GitHub account:

git config --global user.email "your-actual-github-email"

To check your GitHub email:

Open GitHub Email Settings.

Check your primary email.

Copy it into the command above.

3. Verify

git config --global --list

That's it!

Your GitHub username will be used later when creating and publishing your project repository.

where is git hub email
You can find your GitHub email by following these steps:

Open GitHub Email Settings.

Log in using your GitHub account (ShivaniMokashi2803).

Look under the Emails section.

You'll see your primary email address listed there.

How to Create an Automated Profile README using Nodejs and GitHub Actions
Then come back to VS Code
Copy your actual email and run:

git config --global user.email "your-email@example.com"

Note: If GitHub shows a private email such as 12345678+ShivaniMokashi2803@users.noreply.github.com, you can use that instead to keep your personal email private.

Once done, run:

git config --global --list

Send me the output (you can hide your email). We'll continue! ðŸ˜Š

but i cant see email
No problem! Don't worry. â¤ï¸ GitHub sometimes hides the email depending on your account settings.

Let's find it another way.

Method 1: Check your GitHub settings
Open GitHub Email Settings.

Check whether you're logged into ShivaniMokashi2803.

Look for Add email address or Primary email address.

Method 2: Use GitHub's private email
If you don't want to use your personal email:

Open Email settings.

Enable Keep my email addresses private, if available.

GitHub will show an address ending in @users.noreply.github.com.

Copy that address for Git configuration.

Tell me one thing:
When you open GitHub Email Settings, what do you see?

Add email address

Keep my email addresses private

No email displayed at all

You can also share a screenshot (hide any personal information). I'll guide you from there.

ok got everything next step
Perfect, Shivani! â¤ï¸ Now we'll officially start building your Incubyte assessment project.

STEP 2 â€” Create your GitHub repository and project folder
We'll create a completely new repository, as Incubyte explicitly requires a fresh repository for this assessment.

2.1 Create a GitHub repository
Open GitHub â€“ Create New Repository.

Fill in the following details:

REPOSITORY NAME

event-ticket-booking-system

DESCRIPTION

Event Ticket Booking System â€“ Full Stack TDD Assessment for Incubyte

Repository visibility

Public
Initialize repository

Add a README: No

Add .gitignore: No

Choose a license: No

3. Click Create repository.

Don't initialize it with any files because we'll create our first commit locally.

2.2 Create your project folder
Open VS Code.

Open Terminal â†’ New Terminal.

Run:

cd C:\Users\Hp

Create the project directory:

mkdir event-ticket-booking-system

Enter the folder:

cd event-ticket-booking-system

Open the folder in VS Code:

code .

Your VS Code should now open the new project folder.

2.3 Initialize Git
In the VS Code terminal, execute:

git init

Set the main branch:

git branch -M main

Check:

git status

You should see something similar to:

On branch main

No commits yet

nothing to commit
That's correct!

2.4 Create project folders
Execute these commands one by one:

mkdir backend
mkdir frontend
mkdir prompts
mkdir screenshots

Your project structure should look like this:

event-ticket-booking-system

backend/

frontend/

prompts/

screenshots/

2.5 Connect your GitHub repository
Go to the newly created GitHub repository.

Copy its HTTPS URL. It should look similar to:

https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git
Run this in VS Code:

git remote add origin https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git

Verify:

git remote -v

You should see your GitHub repository URL.

STEP 2 completion checklist
Your progress

0/6 completed

Created fresh GitHub repository

Created local project folder

Opened project in VS Code

Initialized Git and main branch

Created backend, frontend, prompts and screenshots folders

Connected local project to GitHub
Once you finish, send me:

Your GitHub repository link.

The output of git status.

The output of git remote -v.

What's next?
STEP 3 â€” Backend setup

We'll create the Node.js + Express + TypeScript application, install dependencies, configure MongoDB Atlas, and start your backend server.

We'll also start following TDD from the beginning, rather than writing all the code first and adding tests at the end.

Let's get Step 2 completed first! ðŸš€

PS C:\Users\Hp\event-ticket-booking-system> git remote add origin https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git
PS C:\Users\Hp\event-ticket-booking-system> git remote -v
origin  https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git (fetch)
origin  https://github.com/ShivaniMokashi2803/event-ticket-booking-system.git (push)
PS C:\Users\Hp\event-ticket-booking-system>
Excellent, Shivani! ðŸŽ‰ Your GitHub remote is successfully connected.

GitHub remote connected
Your output confirms:

Fetch URL configured correctly.

Push URL configured correctly.

Repository: event-ticket-booking-system.

Before Step 3 â€” Verify the folders and Git
Run:

git status

Then:

dir

You should see:

backend
frontend
prompts
screenshots
If everything is present, we'll move ahead.

STEP 3 â€” Initialize the backend
We'll use Node.js + Express + TypeScript.

Our first backend milestone will be:

Create the Node.js application.

Install dependencies.

Configure TypeScript.

Create the Express server.

Start the server successfully.

Verify our first API endpoint.

Don't push or make the first commit yet. We'll create a meaningful initial commit after the project configuration and initial tests are ready.

Send me the output of git status and dir first. Then I'll give you the exact Step 3 commands. ðŸš€

ok step 3 lets start
Let's start, Shivani! ðŸš€

STEP 3 â€” Backend setup (Node.js + Express + TypeScript)
In this step, we'll create the backend application and run your first API server.

Our backend technology

Order in which task execute when we compte i/o operation, event loop, timers, microtasks and why in Nodejs? | by Himanshu Joshi | Medium
Node.js

JavaScript runtime
Abhinav Joshi | Portfolio
Express.js

REST API framework
Download Typescript Logo Vector Free | Logowik
TypeScript

Type-safe development
3.1 Open the backend folder
Make sure your VS Code terminal is currently inside:

C:\Users\Hp\event-ticket-booking-system
Run:

cd backend

Initialize the Node.js project:

npm.cmd init -y

This creates a package.json file.

What is package.json?

It stores:

Project name and version.

Installed dependencies.

Development scripts.

Application configuration.

3.2 Install backend dependencies
We'll install the main dependencies first.

Run:

npm.cmd install express mongoose dotenv cors helmet

What each package does:

Package

Purpose

express

Build REST APIs

mongoose

Connect to MongoDB

dotenv

Manage environment variables

cors

Allow frontend-backend communication

helmet

Add HTTP security headers

Now install development dependencies:

npm.cmd install -D typescript tsx @types/node @types/express @types/cors

These help us develop and execute TypeScript code.

3.3 Configure TypeScript
Generate a TypeScript configuration:

npx.cmd tsc --init

Now open backend/tsconfig.json.

Replace its entire contents with:


{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}

Save the file using Ctrl + S.

3.4 Create backend folders
Make sure your terminal is inside the backend folder.

Run:

mkdir src
mkdir src\config
mkdir src\controllers
mkdir src\models
mkdir src\routes
mkdir src\services
mkdir src\middleware
mkdir src\validators
mkdir src\utils
mkdir tests

Our backend structure will look like this:

backend/

 package.json

 tsconfig.json

 src/

config/

controllers/

models/

routes/

services/

middleware/

validators/

utils/

 app.ts

 server.ts

 tests/

3.5 Create the Express application
Inside backend/src, create a file named app.ts.

Paste this code:


import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// Security middleware
app.use(helmet());

// Cross-origin configuration
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Health check API
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Event Ticket Booking API is running!",
  });
});

export default app;

Understand what we're doing:

express() creates our application.

helmet() adds security-related HTTP headers.

cors() enables cross-origin requests.

express.json() reads JSON request bodies.

/api/health checks whether our backend is working.

3.6 Create the server file
Inside backend/src, create another file named server.ts.

Paste:


import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

This file starts our Express server on port 5000 by default.

3.7 Configure package.json scripts
Open backend/package.json.

Find the "scripts" section and replace it with:

"scripts": {
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}

Save the file.

These commands will let us:

npm run dev â€” Start development server with automatic restart.

npm run build â€” Compile TypeScript.

npm run start â€” Run the compiled application.

3.8 Start your backend server
In the terminal, ensure you're inside:

event-ticket-booking-system\backend
Run:

npm.cmd run dev

Expected output
Server running on port 5000
Now open Chrome and visit:

http://localhost:5000/api/health
You should see:

{
  "success": true,
  "message": "Event Ticket Booking API is running!"
}

First backend milestone

Your Express server is running and responding to HTTP requests.
3.9 Build verification
Open another terminal in VS Code (leave the server running in the first terminal).

Make sure you're in backend and execute:

npm.cmd run build

If successful, TypeScript will compile your application into the dist folder.

Your Step 3 checklist
Backend setup progress

0/8

Initialized Node.js project

Installed backend dependencies

Configured TypeScript

Created backend folder structure

Created app.ts and server.ts

Started Express server successfully

Opened health API in browser

TypeScript build completed successfully
Send me these two things when you finish:

Screenshot or output of your running backend server.

Output of npm.cmd run build.

What comes next?
STEP 4 â€” MongoDB Atlas database integration

We'll:

Create your MongoDB Atlas database.

Configure database credentials securely.

Connect Node.js to MongoDB using Mongoose.

Create our first database model.

Verify that the database connection works.

One important thing: we'll introduce automated tests before implementing the actual business functionality, so our development history demonstrates Incubyte's required TDD approach.

Let's complete Step 3 first! â¤ï¸

User attachment
giving error
Shivani, I found the issue in your screenshot! Don't worry, it's a small JSON syntax error. ðŸ˜Š

Problem: Missing comma in package.json
Look at line 10 in your screenshot.

Currently, you have:

"scripts": {
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}
"keywords": [],

You're missing a comma after the closing } of the scripts section.

Step 1 â€” Fix package.json
Replace your scripts section with this:


"scripts": {
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
},
"keywords": [],

Important Notice the comma after }.

Press Ctrl + S to save.

Step 2 â€” Verify package.json
In your terminal, make sure you're inside the backend folder.

Run:

npm.cmd run

You should see:

dev
build
start
Step 3 â€” Build the backend
Run:

npm.cmd run build

If there are no errors, your TypeScript configuration and backend compilation are working.

Step 4 â€” Start the server
npm.cmd run dev

Open this URL in Chrome:

http://localhost:5000/api/health
Expected response:

{
  "success": true,
  "message": "Event Ticket Booking API is running!"
}

One more thing: I noticed your tsconfig.json tab also shows 2 errors. Let's check those after fixing package.json.

Send me the output of npm.cmd run build. We'll fix any remaining errors before moving to MongoDB. ðŸš€

tsconfig.json 2U like this it is showing error
Shivani, don't worry! ðŸ˜Š I noticed something important.

In VS Code, U does NOT mean an error.

U = Untracked file (Git hasn't added the file yet).

M = Modified file.

2 beside tsconfig.json = VS Code is reporting 2 problems in that file.

Step 1 â€” Check the actual errors
Open tsconfig.json.

Press Ctrl + Shift + M.

The Problems panel will open at the bottom of VS Code.

Look for the two errors under tsconfig.json.

Step 2 â€” Send me the errors
Please copy and paste the two error messages here, or send me a screenshot of the Problems panel.

Don't change anything in tsconfig.json yet.

I want to identify the exact issue rather than randomly changing your configuration.

We'll fix it and make sure npm.cmd run build works successfully before moving forward. ðŸš€

tsconfig.json backend

2

Filter (e.g. text, **/*.ts, /nod...

10

Ã—

No inputs were found in config file 'c:/Users/Hp/event-ticket-booking-system/backend/tsconfig.json'. Specified 'include' paths were '["src/**/**]' and 'exc... ts [Ln 1, Col 1) Option 'moduleResolution=node10' is deprecated and will stop functioning in TypeScript 7.0. Specify compilerOption "ignoreDeprecations": "6,0" ... ts [Ln 6, Col 25] ^ Visit https://aka.ms/ts6 for migration information.

Descr
Shivani, now I can identify the two issues. Don't worry; we'll fix both. ðŸ˜Š

You have two separate problems in tsconfig.json.

Error 1: No inputs were found
Your TypeScript configuration is looking for files inside the src folder, but your app.ts and server.ts appear to be outside that folder in your earlier screenshot.

Fix: Move both files inside src.

Your structure should look like this:

backend/
â”‚
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ config/
â”‚   â”œâ”€â”€ controllers/
â”‚   â”œâ”€â”€ middleware/
â”‚   â”œâ”€â”€ models/
â”‚   â”œâ”€â”€ routes/
â”‚   â”œâ”€â”€ services/
â”‚   â”œâ”€â”€ utils/
â”‚   â”œâ”€â”€ validators/
â”‚   â”œâ”€â”€ app.ts
â”‚   â””â”€â”€ server.ts
â”‚
â”œâ”€â”€ tests/
â”œâ”€â”€ package.json
â””â”€â”€ tsconfig.json
In VS Code:

Drag app.ts into src.
Drag server.ts into src.
Error 2: moduleResolution=node10 is deprecated
This happens because your installed TypeScript version warns about the older Node.js module resolution setting.

Fix: Replace your entire tsconfig.json with this configuration.

Open backend/tsconfig.json, delete everything and paste:

{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Node16",
    "moduleResolution": "Node16",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist", "tests"]
}

Save using Ctrl + S.

Step 3 â€” Verify the configuration
Open your VS Code terminal inside backend.

Run:

npm.cmd run build

Expected result: TypeScript compiles successfully without errors.

Step 4 â€” Start your server
npm.cmd run dev

Open Chrome:

http://localhost:5000/api/health

Expected response:

{
  "success": true,
  "message": "Event Ticket Booking API is running!"
}

Send me the output of npm.cmd run build after these changes.

We'll make sure the backend is completely working before proceeding to MongoDB Atlas. ðŸš€

PS C:\Users\Hp\event-ticket-booking-system> npm.cmd run build
npm error code ENOENT
npm error syscall open
npm error path C:\Users\Hp\event-ticket-booking-system\package.json
npm error errno -4058
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open 'C:\Users\Hp\event-ticket-booking-system\package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: C:\Users\Hp\AppData\Local\npm-cache\_logs\2026-12-12T08_42_23_452Z-debug-0.log
PS C:\Users\Hp\event-ticket-booking-system>
Shivani, I found the issue! ðŸ˜Š Your command is correct, but you're running it from the wrong directory.

Look at your terminal:

PS C:\Users\Hp\event-ticket-booking-system>
Your package.json is inside the backend folder, not the main project folder.

Step 1 â€” Enter the backend folder
Run:

cd backend

Your terminal should now show:

PS C:\Users\Hp\event-ticket-booking-system\backend>
Step 2 â€” Build your backend
Run:

npm.cmd run build

Step 3 â€” Start your server
If the build succeeds, run:

npm.cmd run dev

Expected output:

Server running on port 5000
Step 4 â€” Test in Chrome
Open:

http://localhost:5000/api/health
You should see:

{
  "success": true,
  "message": "Event Ticket Booking API is running!"
}

Remember
Whenever you run backend npm commands, make sure your terminal is inside the backend folder.

Now run cd backend followed by npm.cmd run build and send me the output. We'll proceed only after the build succeeds! ðŸš€

yes it is successfully running but i dont want chatgpt .com
Ohh, understood! ðŸ˜Š You want to access and test your project locally, not through ChatGPT.com.

Your application is running on your own computer.

Do this:
Open Google Chrome.

Click the address bar.

Manually type:

http://localhost:5000/api/health
4. Press Enter.

You should see:

{
  "success": true,
  "message": "Event Ticket Booking API is running!"
}

Important: localhost:5000 is your own backend server. It is not hosted on ChatGPT or the internet.

Just to confirm: do you mean you don't want ChatGPT.com links in my instructions, and want only direct localhost URLs and terminal commands?

ok it is runningg successfully now next step
Awesome, Shivani!! ðŸŽ‰ Your first backend server is successfully running.

Now let's move to the next important part of the Incubyte assessment.

STEP 4 â€” MongoDB Atlas database integration
Our application needs a real database because Incubyte explicitly says an in-memory database is not sufficient.

We'll use MongoDB Atlas to store:

User accounts

Event details

Available ticket seats

Booking records

Booking cancellation status


MongoDB Atlas

Cloud-hosted database

Our database
We'll connect your Express backend to MongoDB using Mongoose.

4.1 Create a MongoDB Atlas account
Open MongoDB Atlas registration.

Sign up or log in.

Create a new project.

Name the project:

EventTicketBooking
Create a free database deployment.

Choose the free/shared option if offered.

Select a cloud provider and a nearby available region.

Name your cluster:

event-ticket-cluster
8. Click Create Deployment.

Free-tier availability and region choices may vary.

4.2 Create a database user
After creating your deployment:

Go to Security â†’ Database Access.

Click Add New Database User.

Enter:

Username: event_admin
Password: Create a strong unique password
Select the appropriate read/write database privileges.

Click Add User.

Security Keep your database password private. Never send it to me or upload it to GitHub.

4.3 Configure network access
Open Security â†’ Network Access.

Click Add IP Address.

For development, select Add Current IP Address.

Save.

If your IP changes later, you'll need to update this setting. Avoid allowing access from all IP addresses unless absolutely necessary.

4.4 Get your MongoDB connection string
Go to Database â†’ Connect.

Select Drivers.

Choose Node.js.

Copy the connection string.

It will look similar to:

YOUR_MONGODB_CONNECTION_STRING://event_admin:<password>@event-ticket-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
Replace <password> with your database user's password.

For our project, use this database name in the connection string:

YOUR_MONGODB_CONNECTION_STRING://event_admin:<password>@your-cluster.mongodb.net/event_ticket_booking?retryWrites=true&w=majority
Use your actual cluster hostname, not the example hostname above.

4.5 Create your environment file
Open your VS Code terminal.

Make sure you are inside:

C:\Users\Hp\event-ticket-booking-system\backend
Create a file named .env.

Inside it, add:

PORT=5000

YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=replace_with_a_long_random_secret
Replace the placeholders with your actual values.

Important: Never commit .env to GitHub.

Now create another file named .env.example:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
This example file is safe to commit because it contains no actual credentials.

4.6 Create the MongoDB connection file
Inside backend/src/config, create:

database.ts

Paste:


import mongoose from "mongoose";

const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);

    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDatabase;

This function connects our backend to MongoDB.

4.7 Update server.ts
Open backend/src/server.ts.

Replace the existing code with:


import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import connectDatabase from "./config/database";

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

Now our backend will connect to MongoDB before starting the server.

4.8 Test the database connection
Stop your existing development server using:

Ctrl + C

Start it again:

npm.cmd run dev

Expected output
MongoDB connected successfully!
Server running on port 5000
If you see these two messages, your database connection is successful!

4.9 Protect your credentials
Open the .gitignore file in the main project folder:

event-ticket-booking-system/.gitignore

If it doesn't exist, create it.

Add:

node_modules/
backend/dist/
backend/.env
frontend/.env
*.log
This prevents your private environment variables from being committed.

Step 4 completion checklist
Database setup

0/10

Created MongoDB Atlas project

Created free database deployment

Created database user

Configured network access

Copied MongoDB connection string

Created backend/.env and .env.example

Created database.ts

Updated server.ts

Verified MongoDB connection

Added .env to .gitignore
Send me the terminal output after running npm.cmd run dev. Please don't share your .env file or connection string.

What we'll build in STEP 5
Test-Driven Development + Authentication foundation

Install Jest and Supertest.

Configure automated backend testing.

Write our first failing registration test (RED).

Implement the User model.

Add password hashing.

Implement registration and login APIs.

Add JWT authentication and role-based authorization.

This is where we'll start demonstrating Incubyte's most important engineering requirement: actual TDD, not just code that happens to work.

Let's finish MongoDB first! ðŸš€

