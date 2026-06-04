# Level 1 — The Vault 🏦

> **Arc:** 🛠️ Make it work · **Unlocks:** real data, stored permanently.

## Briefing

Your server can answer, but it has amnesia — restart it and any data is gone. Time to
give it a memory: a **database**. You'll design the tables Pocket Bank needs, fill them
with a few starter rows, and serve that real data through your first database-backed
endpoint.

## Concepts

**Relational database** — data lives in **tables** (think spreadsheets). Each table has
**columns** (fields) and **rows** (records). We use **PostgreSQL** ("Postgres").

**Primary key** — a column that uniquely identifies each row. Ours is `id`.

**SQL** — the language you use to talk to the database. The two you need now:

```sql
SELECT * FROM clients;                        -- read rows
INSERT INTO clients (name) VALUES ('Alice');  -- add a row
```

**Connecting from Node** — already wired up for you in `src/db.ts`:

```ts
export const pool = new Pool({ /* reads host/user/... from your .env */ });
```

A **pool** is a set of reusable open connections — opening a fresh one per request is
slow, so we borrow from the pool and give it back. You run SQL with `pool.query(...)`,
and the rows come back as `result.rows` (an array of objects).

**The data model** — what Pocket Bank stores:

- **`clients`** — one row per account holder: `id`, `name`, `balance` (in **cents**),
  `credit_limit` (in cents).
- **`transactions`** — one row per money movement: `id`, `client_id` (which client),
  `amount` (cents), `type` (`'credit'` or `'debit'`), `description`, `created_at`.

> 💡 **Why cents (integers), not `9.99`?** Decimals drift with rounding errors —
> a cardinal sin in money software. Store whole cents; format to dollars only when you
> *show* it.

> 💡 **Why `credit_limit`, not `limit`?** `limit` is a reserved word in SQL — name a
> column that and you'll be fighting quotes forever. Small naming choices save future pain.

> 🐳 We hand you Postgres via Docker for now so you don't have to install it. You'll
> learn to containerize your *own* app in Level 7.

## Setup

Start the database from the repo root:

```bash
docker compose up -d db
```

## Worked example — running a query

The mechanic: run SQL from Node, send the rows back as JSON. Here's a throwaway route
that asks Postgres for the current time. Add it in `src/index.ts`:

```ts
import { pool } from "./db";

app.get("/db-check", async (req, res) => {
  const result = await pool.query("SELECT NOW() AS now");
  res.json({ now: result.rows[0].now });
});
```

```bash
curl http://localhost:3000/db-check
# {"now":"2026-01-15T..."}
```

`result.rows` is always an array of row objects — that's all `pool.query` hands back.
Delete this route once you've seen it work.

## 🎯 Your quest

Three parts:

1. **Design the schema.** In `db/schema.sql`, write the SQL that creates the `clients`
   and `transactions` tables described above, then `INSERT` a few starter clients and a
   couple of transactions.

2. **Load it into Postgres:**
   ```bash
   docker compose exec -T db psql -U pocket -d pocketbank < db/schema.sql
   ```

3. **Build the endpoint.** Add **`GET /data`** that returns everything:
   ```json
   { "clients": [ ... ], "transactions": [ ... ] }
   ```
   One query for the clients, one for the transactions. Returning *all* data like this is
   unrealistic on purpose — we'll replace it with proper per-client endpoints, auth, and
   pagination in later levels. Right now the only goal is: **real data, out of the
   database, through your API.**

## ✅ Done when

```bash
node checks/level-1.mjs
# ✅ Level 1 complete — 3 clients and 2 transactions, straight from Postgres!
```

Commit:

```bash
git add -A && git commit -m "Level 1: schema, seed, and the /data endpoint"
```

## 🆘 Stuck?

- **Hint 1** — the `/db-check` example is the whole Node → SQL → JSON round trip. Your
  `/data` route is just two of those queries, returned together in one object.
- **Hint 2** — column types: `id` is a `SERIAL` primary key, `balance`/`credit_limit`/
  `amount` are `INTEGER`, `type` is `TEXT`, `created_at` is `TIMESTAMPTZ DEFAULT now()`.
- **Hint 3** — a transaction belongs to a client, so `transactions.client_id` points at
  `clients.id`. (Search "foreign key" if you're curious — not required to pass.)
- **Hint 4** — schema won't apply? Check the container is up (`docker compose ps`), and
  read psql's error — it prints the exact line it choked on.
- **Search:** `node-postgres pool query example`, `postgres create table serial primary key`
- **Still stuck?** Ask — describing the bug out loud to a human is half the fix.

---

⬅️ Back: [Level 0 — Boot Up](./level-0-boot-up.md) · ➡️ Next: [Level 2 — First Light](./level-2-first-light.md)
