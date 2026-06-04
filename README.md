# 🏦 Pocket Bank — a fullstack journey

A build-it-yourself course disguised as a banking app. You start with nothing and,
one level at a time, end up with a real fullstack application: a TypeScript API, a
Postgres database, a React frontend, login + JWT auth, an admin area, and the whole
thing running in Docker.

**You write the code. Each level teaches a concept, shows you the *mechanic* on a small
example, then hands you a quest to build the real feature yourself.** When you get stuck
(you will — that's the job), there's a hint ladder and things to search. There are no
solution branches on purpose: figuring it out, or asking a human, is the skill you're here to build.

> New to all of this? That's exactly who this is for. The early levels hold your hand;
> the training wheels come off as you go.

## How to play

1. **Fork** this repo and clone *your* fork. This becomes *your* app.
2. Open **`docs/level-0-boot-up.md`** and work through it.
3. Build the feature in `backend/` (and later `frontend/`).
4. Run that level's check until it's green: `node checks/level-0.mjs`.
5. **Commit** — your git history becomes the story of building a fullstack app (and a thing you can show people).
6. Next level. Repeat.

If a level introduces a new tool, it's because the *previous* simple approach just
started to hurt — you'll feel the problem before you get the fix.

## The map

### 🛠️ Make it work — the MVP arc
Build a working, authenticated, deployed app using the simplest tool for each job. Finish this arc and you've genuinely shipped something.

| # | Level | You'll learn |
|---|-------|--------------|
| 0 | Boot Up | frontend vs backend vs database, HTTP/JSON, your first server |
| 1 | The Vault | Postgres, SQL, a schema + your first database-backed endpoint |
| 2 | First Light | React + Vite + TS, native hooks, fetching + rendering your data |
| 3 | Money Moves | POST requests, validation, status codes — credit & debit |
| 4 | Evolve the Schema | migrations + indexes + pagination |
| 5 | Identity & Keys | signup (bcrypt), login, JWT, protected routes, "only your own account" |
| 6 | The Overseer | roles + an admin-only area (authorization) |
| 7 | Ship It 🏁 | Docker images + compose the whole stack → **a real, deployable app** |

### 🚀 Make it robust — the Pro arc
Same app, now hardened. Each tool arrives the moment a real requirement makes the simple version ache.

| # | Level | Triggered by |
|---|-------|--------------|
| P1 | Server state, properly | manual re-fetching gets messy → **TanStack Query** + reusable components & custom hooks |
| P2 | Dynamic queries | filter/sort/search → **a query builder (Kysely)** |
| P3 | Models & relations | a growing relational schema → **an ORM (Drizzle/Prisma)** |
| P4 | Global state at scale | client/UI state sprawls → **Redux**, side by side with TanStack (server vs client state) |
| P5 | Concurrency & the DB | two debits race → **a Postgres function + locking**, tests, and the original Go reference |

### 🎮 New Game+
| Level | About |
|-------|-------|
| N1 — Next.js rebuild | rebuild the frontend with server / client / static components |

## Layout

```
pocket-bank/
├── docs/         the levels (start at level-0)
├── backend/      your Node + TypeScript API
├── frontend/     your React app (created in Level 2)
├── db/           schema, seed, migrations
├── checks/       per-level "are you done?" scripts
└── docker-compose.yml
```

## Prerequisites

- Node.js 18 or newer
- Docker Desktop (to run Postgres)
- A code editor (VS Code is a fine default) and `git`

---

*Pocket Bank grew out of a backend performance challenge ([Rinha de Backend 2024/Q1](https://github.com/MarceloCFerraz/Rinha2024Q1-Marcelo-Golang)). You'll meet that original Go version in Pro Level 5 — same idea, tuned to survive a brutal load test.*
