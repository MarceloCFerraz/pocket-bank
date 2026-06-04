# Pro Level 2 — Dynamic Queries 🔍

> **Arc:** 🚀 Make it robust · **Triggered by:** users want to filter, search, and sort their history.

## Briefing

People want to see *just their debits*, or search transactions by description, or sort
oldest-first. The instant you try to build that on top of raw SQL strings, you're gluing
query fragments together by hand — ugly, easy to break, and a wide-open door for **SQL
injection** if any user input touches the string. This is exactly when a **query builder**
earns its place.

## Concepts

**The ladder: raw → builder → ORM.** You started with raw SQL (you can see every query —
great for learning). A **query builder** lets you *compose* queries in code — add a
`WHERE` only if a filter was passed — while staying close to SQL and fully type-checked.
(An ORM, next level, goes further.) Each rung trades a little control for a little
convenience; knowing *when* to climb is the skill.

**SQL injection** — if you build SQL by concatenating user input
(`"... WHERE description = '" + search + "'"`), a malicious value can rewrite your query.
Builders (and parameterized queries) make that structurally impossible.

We'll use **Kysely** — a typed SQL query builder for TypeScript.

## 🎯 Your quest

1. Install `kysely` and its Postgres dialect; define a small `Database` type describing
   your tables.
2. Refactor the transactions-list query (from Level 4) to build with Kysely.
3. Extend **`GET /clients/:id/transactions`** to accept, in any combination:
   - `?type=credit|debit` — filter by type
   - `?search=<text>` — match the description
   - `?sort=asc|desc` — order by date (default `desc`)
   - (keep `page` / `limit` from Level 4)

Build the query conditionally — only add a `where` when the param is present.

## ✅ Done when

```bash
node checks/pro-2.mjs
# ✅ Pro 2 complete — filtering, search, and sort all hold.
```

```bash
git add -A && git commit -m "Pro 2: Kysely query builder + filter/search/sort"
```

## 🆘 Stuck?

- **Hint 1** — start the query with `db.selectFrom("transactions").where("client_id", "=", id)`,
  then conditionally chain more `.where(...)` calls before `.execute()`.
- **Hint 2** — `?search=` is a partial match: Kysely's `ilike` with `%term%` is what you want.
- **Hint 3** — validate `sort` against a fixed set (`asc`/`desc`) — never feed a raw param
  straight into `orderBy`.
- **Search:** `kysely conditional where`, `kysely ilike`, `sql injection query builder`
- **Still stuck?** Get one filter (`?type=`) working end to end, then add the others — they
  all follow the same conditional-chain pattern.

---

⬅️ Back: [Pro Level 1 — Server State](./pro-1-server-state.md) · ➡️ Next: [Pro Level 3 — Models & Relations](./pro-3-models-and-relations.md)
