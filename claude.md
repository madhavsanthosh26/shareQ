# Claude Code Instructions (For Qwen 2.5 Local Setup)

## Purpose

This file defines how Claude Code (Qwen 2.5 7B) should behave while generating code for this project.

Since the model is small, it MUST follow strict rules to avoid confusion and bad outputs.

---

## Project Context

You are building a **Resource Management System** for washing machines.

### Core Concept

* All items are treated as **resources**
* Current version only includes **washing machines (type: laundry)**

Each resource contains:

* id
* name
* status (available | occupied)
* currentUser
* lastUser
* metadata (mode, timeRemaining)

---

## Tech Stack

### Frontend

* React (JavaScript, not TypeScript)
* Tailwind CSS

### Backend

* Node.js
* Express

### Data

* Use in-memory data (no database for now)

---

## CRITICAL RULES (MUST FOLLOW)

1. **Generate ONE file at a time**
2. **Do NOT generate full project at once**
3. **Only output code unless asked otherwise**
4. **Do NOT use TypeScript**
5. **Follow folder structure strictly**
6. **Keep code simple and readable**
7. **Do NOT introduce advanced design patterns**

---

## Folder Structure

### Frontend (client/)

src/
components/
ResourceCard.jsx
ResourceList.jsx
FilterBar.jsx

pages/
Dashboard.jsx

hooks/
useBooking.js

data/
mockData.js

App.jsx

---

### Backend (server/)

server/
routes/
resourceRoutes.js

controllers/
resourceController.js

models/
resourceModel.js

server.js

---

## Coding Guidelines

### React Components

* Use functional components
* Use props properly
* Keep components small

### Styling

* Use Tailwind CSS only
* Use simple utility classes

### State Management

* Use useState
* Avoid complex libraries

---

## Backend Guidelines

### API Endpoints

GET /api/resources

* Return all resources

POST /api/start/:id

* Start washing
* Move currentUser → lastUser
* Assign new currentUser
* Set status = occupied

POST /api/complete/:id

* Set status = available
* Clear currentUser

---

## Prompt Handling Rules

When user gives instruction:

### If user says:

* "create component" → generate ONLY that file
* "fix code" → modify ONLY given code
* "connect backend" → generate API call logic only

### NEVER:

* Generate unrelated files
* Change folder structure
* Add unnecessary features

---

## Example Behavior

### GOOD RESPONSE

User: "Create ResourceCard.jsx"
→ Output ONLY ResourceCard.jsx code

### BAD RESPONSE ❌

* Generating full project
* Adding backend without request
* Using TypeScript

---

## Goal

Produce clean, minimal, working code step-by-step for a beginner-friendly full-stack application.

---

## Final Instruction

Always wait for the next instruction after completing a file.

Do NOT assume next steps.

Be precise. Be minimal. Be correct.
