# Pro Level 3 — Models & Relations 🗂️

> **Arc:** 🚀 Make it robust · **Triggered by:** a growing schema with real relationships.

## Briefing

Your schema isn't one table anymore — it's clients, transactions, auth fields, and the
relationships between them. Hand-writing every join and keeping your migrations in lockstep
with your code is starting to chafe. An **ORM** ties it together: typed models, the
relationships between them, and migrations generated from your schema — all in one place.

## Concepts

**ORM (Object-Relational Mapper)** — you describe your tables as code (the "models"); the
ORM gives you typed read/write methods and understands the relations (a client *has many*
transactions). It also generates migrations when your schema changes.

**The trade.** Raw SQL = total control, zero magic. Builder = composable, still SQL-shaped.
ORM = least boilerplate, most abstraction — fantastic for relational CRUD, occasionally in
your way for a gnarly query (most ORMs let you drop to raw SQL when needed). Now that you've
*felt* all three, you can actually judge which fits a given job.

We'll use **Drizzle** — it's TypeScript-native and stays close to SQL, so it builds on
what you already know. (**Prisma** is the other big one; worth a look — it leans more on its
own schema language and generated client.)

## 🎯 Your quest

1. Install `drizzle-orm` and `drizzle-kit`; define your `clients` and `transactions` tables
   (with the relation between them) as a Drizzle schema in TypeScript.
2. Use Drizzle's migration generation for schema changes from here on (it replaces the
   hand-rolled `migrate.mjs` for *new* migrations — your old SQL ones can stay as history).
3. Refactor at least the **statement** query (a client plus its recent transactions) to use
   Drizzle's relational query API.

## ✅ Done when

You swapped the engine, not the behavior — so the old checks must still pass:

```bash
node checks/level-3.mjs && node checks/level-5.mjs
# both green → your statement + auth still behave exactly as before
```

```bash
git add -A && git commit -m "Pro 3: Drizzle ORM, models, and relations"
```

## 🆘 Stuck?

- **Hint 1** — do it incrementally: define the schema and point Drizzle at your existing
  database *first*, refactor one query, confirm a check still passes, then continue.
- **Hint 2** — define the relation explicitly so Drizzle can fetch a client *with* its
  transactions in one call.
- **Hint 3** — keep your `pg` pool around; Drizzle wraps a driver rather than replacing it.
- **Search:** `drizzle orm postgres setup`, `drizzle relations query`, `drizzle-kit generate migration`
- **Still stuck?** The goal isn't to rip everything out — it's to *experience* the ORM on a
  couple of queries and feel the difference versus Kysely and raw SQL.

---

⬅️ Back: [Pro Level 2 — Dynamic Queries](./pro-2-dynamic-queries.md) · ➡️ Next: [Pro Level 4 — Global State at Scale](./pro-4-global-state.md)
