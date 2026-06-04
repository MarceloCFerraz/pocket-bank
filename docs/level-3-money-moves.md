# Level 3 — Money Moves 💸

> **Arc:** 🛠️ Make it work · **Unlocks:** changing data — credit and debit.

## Briefing

Your app can *read*. Now it has to *change* things — and the instant you accept input
from the outside world, **validation** and **honest status codes** start to matter. This
is the heart of the bank: moving money, with rules.

## Concepts

**POST requests carry a body.** Reads use `GET`; changes use `POST` with a JSON body
(`express.json()` — already in your `index.ts` — parses it into `req.body`).

**Validate before you act.** Never trust input. Check it up front and bail early (guard
clauses) before you touch the database.

**Status codes are how you tell the caller what happened:**

- `200` — done.
- `404` — that thing doesn't exist (unknown client).
- `422` — you sent something I can't accept (bad input, or a debit that breaks the rules).

Send a small JSON error body too, so the frontend can show *why*.

**The rules of Pocket Bank:**

- `amount` is a **positive integer** (cents).
- `type` is `"credit"` (adds) or `"debit"` (subtracts).
- `description` is **1–10 characters**.
- A **debit may not push the balance below `-credit_limit`.** Someone with a 1000-cent
  limit can go to -1000, never -1001.

## Worked example — validation, no database

The mechanic: read the body, check it, answer with the right status. This toy route
touches nothing — it just judges your input:

```ts
app.post("/validate-demo", (req, res) => {
  const { amount } = req.body;
  if (!Number.isInteger(amount) || amount <= 0) {
    return res.status(422).json({ error: "amount must be a positive integer" });
  }
  return res.status(200).json({ ok: true, amount });
});
```

```bash
curl -s -X POST localhost:3000/validate-demo -H 'content-type: application/json' -d '{"amount":-5}'
# {"error":"amount must be a positive integer"}
```

Notice the shape: **guard → guard → act → respond.** Your real endpoint is this, plus a
database and the money rules. Delete the demo when you've seen it work.

## 🎯 Your quest

**Backend:**

1. **`POST /clients/:id/transactions`** with body `{ amount, type, description }`.
   - 404 if the client doesn't exist.
   - 422 if the input breaks any rule (including an over-limit debit).
   - On success: update the client's `balance`, insert a row in `transactions`, and
     return `200` with `{ balance, credit_limit }` (the *new* balance).
2. **`GET /clients/:id/statement`** returning the current balance plus the **10 most
   recent** transactions:
   ```json
   {
     "balance": -500,
     "credit_limit": 100000,
     "statement_date": "2026-01-15T...",
     "recent_transactions": [
       { "amount": 500, "type": "debit", "description": "coffee", "created_at": "..." }
     ]
   }
   ```

**Frontend:** pick a client, show their statement, and add **Credit** and **Debit**
buttons/forms. After a successful move, re-fetch the statement so the balance updates.
(That manual re-fetch will start to feel clumsy — hold that thought; Pro Level 1 fixes it.)

## ✅ Done when

```bash
node checks/level-3.mjs
# ✅ Level 3 complete — money moves, rules hold, statement reads true.
```

The check makes a real credit, confirms the balance moved, checks the statement, and
makes sure an unknown client gives `404` and an over-limit debit gives `422`.

```bash
git add -A && git commit -m "Level 3: credit, debit, and statements"
```

## 🆘 Stuck?

- **Hint 1** — the demo route is your validation skeleton. Add the `type` and
  `description` checks next to the `amount` one.
- **Hint 2** — to apply the rule, you need the client's current `balance` and
  `credit_limit` *first* (one `SELECT`), then decide, then `UPDATE` + `INSERT`.
- **Hint 3** — for a debit, the new balance is `balance - amount`; reject if that's below
  `-credit_limit`. For a credit it's `balance + amount`.
- **Hint 4** — "last 10, newest first" is `ORDER BY created_at DESC LIMIT 10`.
- **Search:** `express post request body`, `postgres update returning`, `sql order by limit`
- **Still stuck?** Sketch the steps in plain words before writing SQL — the order of
  operations *is* the puzzle here.

---

⬅️ Back: [Level 2 — First Light](./level-2-first-light.md) · ➡️ Next: [Level 4 — Evolve the Schema](./level-4-evolve-the-schema.md)
