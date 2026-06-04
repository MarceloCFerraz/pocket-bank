# Level 7 — Ship It 🚢

> **Arc:** 🛠️ Make it work · **The finish line.** One command brings the whole stack up.

## Briefing

You've built a real, authenticated fullstack app. The last thing standing between you and
"anyone can run this" is the setup dance: install Node, install Postgres, set env vars,
run migrations, start two servers… **Containers** collapse all of that into
`docker compose up`. Finish this level and you've genuinely *shipped* something — a thing
you can hand to a stranger (or a future employer) and they can run it in one command.

## Concepts

**Image vs container** — an **image** is a frozen recipe of your app + everything it needs
to run (OS, Node, your code). A **container** is a running instance of that image. You
write a `Dockerfile` to describe the image.

**Multi-stage build** — build your TypeScript in one stage (with all the dev tools), then
copy just the compiled output into a small final image. Smaller, cleaner, faster to ship.

**Compose, the sequel** — you've used `docker-compose.yml` to run Postgres since Level 1.
Now you add your own `api` (and optionally `frontend`) services next to it, so the whole
system comes up together, wired by service name.

**Health checks** — remember `GET /health` from Level 0? This is where it pays off:
Compose can poll it to know your API is actually ready, not just started.

## Worked example — a tiny multi-stage Dockerfile

The shape (yours will need your real build/start commands):

```dockerfile
# build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# run stage
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]
```

That's the pattern: a fat builder, a lean runner. The quest is making it actually fit
*your* backend (and running migrations on startup).

## 🎯 Your quest

1. **Write `backend/Dockerfile`** that builds and runs your API.
2. **Add an `api` service** to `docker-compose.yml`: build from `backend/`, pass the DB
   env vars (point `DB_HOST` at the `db` service name, not `localhost`), pass `JWT_SECRET`,
   `depends_on` the db. Make sure migrations run (an entrypoint, or a one-off
   `docker compose run`).
3. **Bring it all up:** `docker compose up --build` should start db + api together, and
   `/health` should answer from inside the container.
4. *(Optional but satisfying)* containerize the `frontend` too, or build it and serve the
   static files.

## ✅ Done when

With the stack running via Docker:

```bash
node checks/level-7.mjs
# ✅ Level 7 complete — the whole stack runs from one `docker compose up`. You shipped it. 🎉
```

```bash
git add -A && git commit -m "Level 7: Dockerized — the stack ships"
```

> 🏁 **That's the MVP arc.** Stop here and you've built and shipped a real fullstack app:
> database, API, auth, roles, a React UI, all containerized. Everything past this point is
> about making it *better* — pick it up whenever you've got the momentum.

## 🆘 Stuck?

- **Hint 1** — inside Compose, services reach each other by **service name**. Your API's
  `DB_HOST` is `db`, not `localhost`.
- **Hint 2** — `.dockerignore` (with `node_modules` and `dist`) keeps your image small and
  your build fast.
- **Hint 3** — migrations need to run against the containerized db before the API serves
  real requests. The simplest version: run `node db/migrate.mjs` as a step before `npm start`.
- **Hint 4** — build failing? Read the layer it stops on; Docker tells you exactly which
  `COPY`/`RUN` broke.
- **Search:** `node multi-stage dockerfile`, `docker compose depends_on healthcheck`, `dockerignore node`
- **Still stuck?** Get the `api` container talking to the `db` container first; worry about
  the frontend image after the backend is green.

---

⬅️ Back: [Level 6 — The Overseer](./level-6-the-overseer.md) · ➡️ Next: [Pro Level 1 — Server State, Properly](./pro-1-server-state.md)
