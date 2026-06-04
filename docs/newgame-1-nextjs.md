# New Game+ — Rebuild in Next.js 🎮

> **Arc:** 🎮 New Game+ · **Triggered by:** wanting SEO, a fast first paint, and server-side data.

## Briefing

Your Vite app is a **single-page app**: the browser downloads a near-empty HTML shell, then
JavaScript fetches everything and draws the page. Great for an app behind a login — not
great when you want search engines to read your pages or a fast first paint on a slow phone.
**Next.js** renders on the *server*. This isn't another increment on your existing frontend
— it's a different paradigm, so you'll rebuild, and in doing so learn the model a huge share
of React jobs use. Your backend doesn't change at all.

## Concepts

**SPA vs SSR.** SPA: render in the browser (what you have). SSR: render HTML on the server
and send it ready-to-read. Next.js does SSR (and more) with a file-based **app router** —
a file in `app/` *is* a route.

**The three kinds of components/pages:**

- **Server components** (the default) run on the server. They can fetch data — even talk to
  a database — directly, and ship **zero** JavaScript to the browser. Perfect for a
  read-mostly dashboard.
- **Client components** (`"use client"` at the top) run in the browser. You need these for
  interactivity — `useState`, event handlers, your TanStack/Redux hooks. Forms, buttons.
- **Static** pages are rendered once at build time and served as plain HTML — ideal for
  things that don't change per request (a marketing/landing page).

The art is choosing: server by default, client only where you need interactivity.

## 🎯 Your quest

1. Scaffold a **new** Next.js app (this is New Game+ — leave your Vite app intact for
   comparison).
2. Rebuild a couple of pages against your **existing** Pocket Bank API:
   - the **dashboard** as a **server component** that fetches the statement on the server
   - the **login form** as a **client component** (`"use client"`) — it needs state and a
     submit handler
3. Notice what moves: where data fetching happens, where state is allowed to live, and how
   much JS ships to the browser.

## ✅ Done when

By eyeball:

- The app runs on Next.js and your dashboard is a **server component** rendering with data
  fetched server-side (view source — the content is *in the HTML*, not blank).
- Interactive pieces are marked `"use client"` and still work.

```bash
git add -A && git commit -m "New Game+: Next.js rebuild with server & client components"
```

## 🆘 Stuck?

- **Hint 1** — start with `create-next-app` (TypeScript, app router). A page is
  `app/dashboard/page.tsx`.
- **Hint 2** — a server component can be an `async` function that `await`s your API right in
  the body. No `useEffect`, no loading flag.
- **Hint 3** — the moment you reach for `useState` or an `onClick`, that file needs
  `"use client"` at the very top.
- **Hint 4** — keep secrets server-side: server components can read env/secrets the browser
  must never see.
- **Search:** `next.js app router server components`, `next.js use client`, `create-next-app typescript`
- **Still stuck?** Build one server-rendered page that fetches and displays data first; add
  interactivity (and `"use client"`) only once that renders.

---

🏁 **You reached the end.** You went from "what's a backend?" to a containerized, authed,
ORM-backed fullstack app — and then rebuilt the front of it server-side. Your git log is the
proof. Go build something of your own next.

⬅️ Back: [Pro Level 5 — Concurrency & the DB](./pro-5-concurrency.md)
