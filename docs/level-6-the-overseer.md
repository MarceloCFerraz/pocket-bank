# Level 6 — The Overseer 👁️

> **Arc:** 🛠️ Make it work · **Unlocks:** roles — an admin who sees everything, and users who can't.

## Briefing

Some people get to see more than others. An **admin** should be able to pull *every*
transaction across *every* client; a normal user must never touch that. This is
**authorization** — not "who are you" but "what are you allowed to do" — and the golden
rule is that it lives on the **server**, checked on every request. Hiding a button in the
UI is not security.

## Concepts

**Roles** — you already added a `role` column in Level 5 (`'user'` / `'admin'`). Now it
earns its keep.

**Authorization middleware** — like your auth middleware, but it also checks
`req.user.role === 'admin'` and answers `403` if not. Stack it on the admin routes only.

**Defense on the server, always.** The frontend will *also* hide the admin page from
non-admins — that's good UX. But even if someone forges a request by hand, the server
must still say `403`. Never trust the client to enforce permissions.

**Making an admin** — signups create `'user'`s (you'd never let the public mint admins).
You promote one deliberately. For now, sign yourself up and run:

```sql
UPDATE clients SET role = 'admin' WHERE email = 'you@example.com';
```

## Worked example — a role gate

The mechanic — one more guard, reusing what the token already told you:

```ts
function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "admins only" });
  }
  next();
}

// app.get("/admin/something", authMiddleware, requireAdmin, handler)
```

That's the entire idea: authenticate first (who are you), then authorize (are you admin).

## 🎯 Your quest

**Backend:** **`GET /admin/transactions`** — every transaction across all clients, behind
your auth middleware **and** an admin check. A normal user's token gets `403`; no token
gets `401`.

**Frontend:** an **Admin** page that lists all transactions, shown **only** when the
logged-in user's role is `admin` (hide the nav link otherwise). Confirm for yourself that
a normal user hitting the endpoint directly still gets refused.

## ✅ Done when

```bash
node checks/level-6.mjs
# ✅ Level 6 complete — admins see all; users are turned away.
```

The check confirms a normal user gets `403` and no token gets `401` on `/admin/transactions`.
To also test the *admin* succeeds, promote your account (SQL above) and set
`ADMIN_EMAIL` / `ADMIN_PASSWORD` in your environment before running it.

```bash
git add -A && git commit -m "Level 6: roles and the admin area"
```

## 🆘 Stuck?

- **Hint 1** — order matters: `authMiddleware` runs first (sets `req.user`), then
  `requireAdmin` reads `req.user.role`.
- **Hint 2** — on the frontend you already stored the `client` (with its `role`) at
  login; read it to decide whether to render the Admin link.
- **Hint 3** — "all transactions" can get big — reuse your Level 4 pagination here.
- **Search:** `express role based access control middleware`, `403 vs 401`
- **Still stuck?** Test the refusal path with `curl` and a normal user's token before
  building the UI — it's the part that actually matters.

---

⬅️ Back: [Level 5 — Identity & Keys](./level-5-identity-and-keys.md) · ➡️ Next: [Level 7 — Ship It](./level-7-ship-it.md)
