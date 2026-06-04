# Level 4 — Evolve the Schema 🧬

> **Arc:** 🛠️ Make it work · **Unlocks:** a schema that can change safely, and queries that stay fast.

## Briefing

Right now your schema lives in one `schema.sql` that you ran by hand, once. The moment
you need to *change* it — and you will, constantly — that file is a problem: did you run
the change? On which database? What if you need to undo it? This is what **migrations**
solve. While we're here, you'll also meet **indexes** (why some queries are slow and how
to fix them) and **pagination** (because "give me ALL the transactions" stops being okay).

## Concepts

**Migration** — a single, ordered, *recorded* change to your database. Instead of one big
file you keep editing, you write a numbered sequence: `001_init.sql`, `002_add_index.sql`,
… Each runs **once**, in order, and the database remembers which ones it has applied. New
machine? Run them top to bottom and you've rebuilt the schema exactly.

> Real teams use tools (node-pg-migrate, Flyway, and the one your ORM brings in Pro
> Level 3) that do this for you. You're going to run a tiny version yourself first, so
> the "magic" is just a tracking table and a loop.

**Index** — a lookup structure the database keeps so it doesn't have to scan every row.
Searching transactions by client with no index means reading the whole table; with an
index on `(client_id, created_at)` it jumps straight to the rows it needs. You can *see*
the difference with `EXPLAIN ANALYZE`.

**Pagination** — returning data in pages (`?page=2&limit=20`) instead of everything at
once. Non-negotiable once a table has thousands of rows.

## A migration runner (drop this in)

Create `db/migrate.mjs` — this is the "tool", and it's small enough to read in one sitting:

```js
import { readdirSync, readFileSync } from "node:fs";
import { Client } from "pg";
import "dotenv/config";

const db = new Client({
  host: process.env.DB_HOST, port: Number(process.env.DB_PORT),
  user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME,
});
await db.connect();
await db.query(`CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, run_at timestamptz DEFAULT now())`);

const done = new Set((await db.query("SELECT name FROM _migrations")).rows.map((r) => r.name));
const files = readdirSync("db/migrations").filter((f) => f.endsWith(".sql")).sort();

for (const file of files) {
  if (done.has(file)) continue;
  console.log("applying", file);
  await db.query(readFileSync(`db/migrations/${file}`, "utf8"));
  await db.query("INSERT INTO _migrations (name) VALUES ($1)", [file]);
}
console.log("migrations up to date");
await db.end();
```

Run it any time with `node db/migrate.mjs`. It applies only what's new.

## 🎯 Your quest

1. **Adopt migrations.** Make a `db/migrations/` folder. Move your existing schema into
   `001_init.sql` (creating the tables + seed). On a fresh database, `node db/migrate.mjs`
   should build everything.
2. **Add an index.** Write `002_add_transaction_index.sql` that adds an index on
   `transactions (client_id, created_at)`. Before and after, run `EXPLAIN ANALYZE` on a
   "recent transactions for a client" query and read what changed.
3. **Paginate.** Add **`GET /clients/:id/transactions?page=1&limit=20`** returning a page
   of that client's transactions, newest first:
   ```json
   { "page": 1, "limit": 20, "transactions": [ ... ] }
   ```

## ✅ Done when

```bash
node checks/level-4.mjs
# ✅ Level 4 complete — migrations apply, pagination pages.
```

The check posts a handful of transactions, then confirms `limit` caps the page size and
`page` actually moves through the results in order.

```bash
git add -A && git commit -m "Level 4: migrations, an index, and pagination"
```

## 🆘 Stuck?

- **Hint 1** — if you already ran the old `schema.sql`, your tables exist. Either start
  the DB fresh (`docker compose down -v && docker compose up -d db`) or make `001_init.sql`
  use `CREATE TABLE IF NOT EXISTS`.
- **Hint 2** — pagination math: `LIMIT $limit OFFSET ($page - 1) * $limit`.
- **Hint 3** — guard the inputs: `page` and `limit` should be positive integers, and cap
  `limit` (say, 100) so nobody asks for a million rows.
- **Search:** `postgres explain analyze index`, `sql limit offset pagination`
- **Still stuck?** Run the same query with and without the index and compare the
  `EXPLAIN` output — seeing "Seq Scan" become "Index Scan" makes it click.

---

⬅️ Back: [Level 3 — Money Moves](./level-3-money-moves.md) · ➡️ Next: [Level 5 — Identity & Keys](./level-5-identity-and-keys.md)
