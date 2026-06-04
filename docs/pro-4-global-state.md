# Pro Level 4 — Global State at Scale 🌐

> **Arc:** 🚀 Make it robust · **Triggered by:** auth and UI state sprawling through Context and props.

## Briefing

Your token, the current user, maybe a theme or a stack of toast notifications — this state
is needed all over the app, and right now it's threaded through Context and prop-drilling.
TanStack Query already handles your *server* data beautifully. This is something different:
**client state**. That's Redux's job — and the two tools live together, each owning its half.

## Concepts

**Server state vs client state — the distinction that matters most here.**

- **Server state** lives in your database, arrives async, can go stale. *TanStack Query
  owns it.* (statements, transactions, the admin list)
- **Client state** is born and lives in the browser. *Redux owns it.* (am I logged in, who
  am I, is the sidebar open, what toasts are showing)

Conflating the two is one of the most common React mistakes — people dump server data into
Redux and then hand-manage caching that TanStack would've done for free. Keep them separate.

**Redux Toolkit (RTK)** — the modern, low-boilerplate Redux: a `store`, `slices` (a chunk
of state + the functions that change it), and the `useSelector` / `useDispatch` hooks to
read and update from any component.

**Honest note:** an app this size can absolutely get by on Context for auth. The point of
this level isn't that Pocket Bank *needs* Redux — it's that you should know it, and know
*when* the indirection starts paying for itself (lots of client state, many readers,
complex updates).

## 🎯 Your quest

1. Add Redux Toolkit; create a `store`.
2. Move **auth/session** (token, current client) into an `auth` slice; log in/out by
   dispatching actions; read it with `useSelector`.
3. Move one piece of **UI state** into a slice too — a theme toggle, or a toast/notification
   queue.
4. Leave **all server data in TanStack Query.** Don't move statements/transactions into
   Redux — that's the trap.

## ✅ Done when

By eyeball again (it's all client-side):

- Logging in/out flows through Redux; components read the user via `useSelector`.
- Some UI state (theme/toasts) is in a slice and works app-wide.
- Server data is *still* in TanStack Query — Redux holds none of it.

```bash
git add -A && git commit -m "Pro 4: Redux Toolkit for client state, alongside TanStack"
```

## 🆘 Stuck?

- **Hint 1** — `createSlice` gives you actions + reducer in one go; wrap your app in RTK's
  `<Provider store={store}>`.
- **Hint 2** — persist the token: an `auth` slice can hydrate from `localStorage` on load
  and write back when it changes.
- **Hint 3** — if you catch yourself adding a "loading" flag for fetched data in a slice,
  stop — that's TanStack's job.
- **Search:** `redux toolkit createSlice useSelector`, `server state vs client state`
- **Still stuck?** Move just the auth slice first; the UI-state slice is the same pattern
  once auth clicks.

---

⬅️ Back: [Pro Level 3 — Models & Relations](./pro-3-models-and-relations.md) · ➡️ Next: [Pro Level 5 — Concurrency & the DB](./pro-5-concurrency.md)
