# Level 2 — First Light 🌅

> **Arc:** 🛠️ Make it work · **Unlocks:** your first frontend, showing real data.

## Briefing

So far it's all been `curl` and raw JSON. Time to put a face on it. You'll build a React
app that talks to your API and renders your clients in the browser — the first moment
both halves of "fullstack" sit in the same picture.

## Concepts

**React** — a library for building UIs out of **components**: functions that return
markup (called **JSX**, or **TSX** with TypeScript). **Vite** is the tool that runs and
builds your React app.

**Rendering a list** — you turn an array of data into elements with `.map()`.

**State, with hooks** — a **hook** is a function React gives you to plug into its
machinery:

- `useState` holds a value; when you change it, the component re-renders.
- `useEffect` runs code *after* the component renders — perfect for fetching data once
  when the page loads.

**Talking to the API** — the browser's built-in `fetch()`. And the wall you'll smack
into: **CORS**. A browser won't let a page served from one origin (your frontend, on a
dev port) call an API on a *different* origin (your backend, on another port) — unless
the API explicitly says "this origin is allowed." You'll see the error first, then open
that door on the server.

## Setup

From the repo root, create the app, then start it:

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it — you'll get Vite's
starter page. Keep your backend running in its own terminal.

## Worked example — render a list from state

The mechanic: data lives in state, `.map()` turns it into elements.

```tsx
import { useState } from "react";

function Demo() {
  const [names] = useState(["Alice", "Bob", "Carol"]);
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
```

The `key` is how React keeps track of each item in a list. That's the whole pattern —
now you'll feed it *real* data instead of a hardcoded array.

## 🎯 Your quest

1. When the page loads, **fetch `GET /data`** from your API (`useEffect` to run it once,
   `fetch` to call it, `useState` to hold the result).
2. **Render the clients in a table**: name, balance, credit limit. Balance and limit are
   in **cents** — divide by 100 when you show them.
3. You'll hit a **CORS error** first — open the browser's dev console and read it; it's a
   rite of passage. Then fix it on the **backend**: add the `cors` package and tell
   Express to allow requests from your frontend's origin.

## ✅ Done when

The browser shows a table of your real clients — pulled from Postgres, served by your
API, rendered by React. And the backend check confirms the door is open:

```bash
node checks/level-2.mjs
# ✅ Level 2 complete — your API sends CORS headers; the browser can talk to it.
```

```bash
git add -A && git commit -m "Level 2: React frontend + CORS"
```

## 🆘 Stuck?

- **Hint 1** — `fetch("http://localhost:3000/data")` returns a promise; you `await
  res.json()` to get the body. Inside `useEffect`, define an `async` function and call it.
- **Hint 2** — pass `[]` as `useEffect`'s second argument so it runs *once*, not on every render.
- **Hint 3** — the CORS error names the fix in its own text: the server must send an
  `Access-Control-Allow-Origin` header. The `cors` package is two lines in `index.ts`.
- **Hint 4** — TypeScript will want a type for a client. Start with an `interface` that
  matches the JSON: `id`, `name`, `balance`, `credit_limit`.
- **Search:** `react useeffect fetch data`, `express enable cors`
- **Still stuck?** Describe what you see in the console to someone — CORS errors are very googleable once you quote the exact message.

---

⬅️ Back: [Level 1 — The Vault](./level-1-the-vault.md) · ➡️ Next: [Level 3 — Money Moves](./level-3-money-moves.md)
