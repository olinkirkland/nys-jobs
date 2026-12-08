# Project Overview

This is a full-stack job portal application.

- **Client (`/client`):** Vue 3 (Composition API, `<script setup>`), Vue Router, Pinia.
- **Server (`/server`):** Node.js / Express REST API with embedded SQLite database (`better-sqlite3`, persisted locally at `server/data/jobs.db`).

# Project Management & Workflow

- **`@TASKS.md`**: Tracks active tasks, bugs, and current sprint work. Check this before starting new features and mark items `[x]` when completed.
- **`@IDEAS.md`**: Backlog for future features and architectural experiments. Do not implement items from here unless explicitly asked. When implementing these items, always first discuss with the user.
- Process each new idea by rewriting it into a clear, actionable engineering task. If a task is ambiguous or lacks acceptance criteria, ask the user for clarification before moving it. For complex tasks, break it up into multiple smaller tasks.
- Process each task one by one. When all tasks are in `tasks.md` are complete, copy those tasks into `archived-tasks/tasks_{date}`. If more than one tasks list is stored in one day, append `_2`, `_3`, and so on to the file name.

# Coding Conventions

- **Vue Components:** Always use `<script setup lang="ts">` (or remove `lang="ts"` if using plain JS). Keep components small and modular.
- **API Calls:** Centralize all client HTTP requests in `client/src/services/` rather than calling `fetch` or `axios` directly inside `.vue` files.
- **Server Routes:** Validate all incoming request payloads on the backend before touching the database.
- **Error Handling:** Return consistent JSON error objects `{ error: "Message" }` from the server and display user-friendly notifications on the client.

# Commands

- **Install dependencies:** `npm install` (runs at root to install dependencies for root, `/client`, and `/server`)
- **Run client & server together:** `npm run dev` (runs both concurrently from root)
- **Run client dev server:** `npm run dev:client` (or `cd client && npm run dev`)
- **Run backend server:** `npm run dev:server` (or `cd server && npm run dev`)

# Guardrails

- Never commit `.env` files or hardcode API keys, database URLs, or JWT secrets.
- Ask for confirmation before modifying database schemas or installing new third-party packages.
