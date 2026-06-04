# Pro Level 5 — Concurrency & the DB ⚔️

> **Arc:** 🚀 Make it robust · **Triggered by:** two debits at the same instant getting the balance wrong.

## Briefing

Here's a bug you can't see until you go looking: fire two debits against the same account
at the *exact* same moment and your balance can come out wrong — or someone overspends
their limit. This is a **race condition**, and it's the whole reason the original Rinha de
Backend challenge (the Go project this course grew from) exists. Time to make money moves
**atomic** — and then go read how the Go version survives a brutal load test doing it.

## Concepts

**The race.** Your debit does read-modify-write: read the balance, check the limit, write
the new balance. If two requests read the *same* starting balance before either writes,
one update clobbers the other (a "lost update") — and the limit check both passed against
stale data.

**Fixes, increasingly bulletproof:**

- A **database transaction** (`BEGIN`/`COMMIT`) makes the steps all-or-nothing.
- A **row lock** — `SELECT ... FOR UPDATE` — makes the second request *wait* until the
  first finishes, so it reads fresh data. This is the usual fix.
- An **advisory lock** or moving the whole credit/debit into a **Postgres function**
  (plpgsql) keeps the logic atomic and close to the data. (This is what the Go reference does.)

## 🎯 Your quest

1. **Reproduce the bug.** Write a script that fires many concurrent debits at one account
   and show the final balance is wrong (or dips below `-credit_limit`).
2. **Fix it.** Wrap the read-check-write in a transaction with `SELECT ... FOR UPDATE`, *or*
   move credit/debit into a Postgres function. Re-run your script — the balance is now
   exactly right under concurrency.
3. **Add a test** that encodes this (concurrent debits → exact final balance).
4. **Meet the reference.** Open the original Go repo (linked at the bottom of the README)
   and find how it handles the same problem — `pg_advisory_xact_lock`, `FOR UPDATE`, and a
   Postgres tuned to survive thousands of requests per second. Note 3 things it does
   differently from yours.

## ✅ Done when

```bash
node checks/pro-5.mjs
# ✅ Pro 5 complete — concurrent debits land exactly right. No lost updates.
```

```bash
git add -A && git commit -m "Pro 5: atomic transactions, locking, and a concurrency test"
```

## 🆘 Stuck?

- **Hint 1** — to *cause* the race, don't `await` the debits one by one; fire them all and
  `await Promise.all(...)`.
- **Hint 2** — `FOR UPDATE` only locks within a transaction: `BEGIN; SELECT ... FOR UPDATE;
  UPDATE ...; COMMIT;`. With `pg`, that means using a single client (not the pool) for the
  whole transaction.
- **Hint 3** — the fix is correct when the final balance equals `start − Σ(debits)` every
  single run, no matter the concurrency.
- **Search:** `postgres select for update lost update`, `node-postgres transaction begin commit`, `pg_advisory_xact_lock`
- **Still stuck?** Prove the bug *first* — watching the balance come out wrong is what makes
  the fix mean something.

---

⬅️ Back: [Pro Level 4 — Global State at Scale](./pro-4-global-state.md) · ➡️ Next: [New Game+ — Rebuild in Next.js](./newgame-1-nextjs.md)
