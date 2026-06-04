# Pro Level 1 — Server State, Properly 🔄

> **Arc:** 🚀 Make it robust · **Triggered by:** that manual re-fetch after every transaction.

## Briefing

Remember the clunky bit in Level 3 — credit the account, then *manually* re-fetch the
statement so the balance updates? And the loading/error handling you copy-pasted into
every component? That's the smell. Data that lives on the server is a different beast from
a local toggle, and there's a tool built exactly for it: **TanStack Query**.

## Concepts

**Local state vs server state.** `useState` is great for *your* stuff — a form input, an
open/closed menu. But server data is **async**, **shared across components**, and **goes
stale** (someone else moved money). `useState` + `useEffect` handle that badly, and you
end up hand-rolling caching, loading flags, and refetch logic everywhere.

**TanStack Query** owns server state for you:

- `useQuery` — fetches, caches, and hands you `data` / `isLoading` / `error` for free.
- `useMutation` — for writes (your credit/debit), with `onSuccess` hooks.
- **Invalidation** — after a mutation, you *invalidate* the statement query and TanStack
  re-fetches it automatically. The manual re-fetch disappears.

**Custom hooks & reusable components.** Once two pages both need the statement, the fetch
logic wants to live in one place — a `useStatement(id)` hook. Once you render a transaction
row in two spots, it wants to be a `<TransactionRow />`. Extracting these is how components
stay small and readable.

## 🎯 Your quest

1. Install `@tanstack/react-query` and wrap your app in a `QueryClientProvider`.
2. Replace the statement's `useEffect`/`fetch` with `useQuery`.
3. Make credit/debit a `useMutation` that **invalidates** the statement on success — the
   balance now refreshes itself.
4. Extract at least one **custom hook** (e.g. `useStatement`) and one **reusable component**
   (e.g. `<TransactionRow />`).

## ✅ Done when

This one's by eyeball, not a script — frontend wiring doesn't show up over HTTP:

- After a credit or debit, the balance updates **without any manual re-fetch in your code**.
- Loading and error states come from the query, not from hand-rolled flags.
- The same fetch logic isn't copy-pasted across components.

```bash
git add -A && git commit -m "Pro 1: TanStack Query, custom hooks, reusable components"
```

## 🆘 Stuck?

- **Hint 1** — `useQuery({ queryKey: ["statement", id], queryFn: () => ... })`. The
  `queryKey` is how you later invalidate exactly this data.
- **Hint 2** — in the mutation's `onSuccess`, call
  `queryClient.invalidateQueries({ queryKey: ["statement", id] })`.
- **Hint 3** — a custom hook is just a function starting with `use` that calls other hooks
  and returns what a component needs.
- **Search:** `tanstack query useQuery useMutation invalidateQueries`, `react custom hook`
- **Still stuck?** Convert one read to `useQuery` first and delete its `useEffect`. The
  win is immediate and the rest follows the same shape.

---

⬅️ Back: [Level 7 — Ship It](./level-7-ship-it.md) · ➡️ Next: [Pro Level 2 — Dynamic Queries](./pro-2-dynamic-queries.md)
