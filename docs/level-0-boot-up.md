# Level 0 — Boot Up 🥾

> **Arc:** 🛠️ Make it work · **Unlocks:** your very first running backend.

## Briefing

Before we build a bank, let's get your dev setup working and demystify the three
words you'll hear on repeat: **frontend**, **backend**, and **database**. By the end of
this level you'll have a server of your own answering a request. Tiny step — but
everything else stands on it.

## What you're building (the whole journey)

**Pocket Bank**, a little banking app: people sign up, log in, see their balance, move
money (credit / debit), and admins can see every transaction. You'll build the
**backend** (API + database) and the **frontend** (UI) yourself, one level at a time,
committing as you go. Your git history *is* your progress.

## Concepts

**Frontend** — what runs in the browser: buttons, forms, the stuff a human sees and
clicks. We will go deeper on this rabbit hole, no rush.

**Backend** — a program running on a server that the frontend talks to. It holds the
rules (*"can this person afford this debit?"*) and talks to the database. It has no UI —
it speaks **HTTP** and **JSON**.

**Database** — where data lives *permanently*. Restart the backend and the data is still
there.

**How they talk — HTTP.** The caller sends a **request** (`GET /health`); the backend
sends back a **response** (status `200`, body `{"status":"ok"}`). **JSON** is the text
format both sides use for data.

**Your tools:** `Node.js` (runs JavaScript/TypeScript outside the browser), `npm`
(installs packages), `TypeScript` (JavaScript with type-checking), `Express` (a tiny
library for defining HTTP routes), and `git` (tracks your changes).

## Setup (once)

1. Install **Node.js 18+** — confirm with `node --version`.
2. Install **Docker Desktop** (you'll use it to run Postgres in Level 1).
3. **Fork** this repo on GitHub, then clone *your* fork and open it.
4. Install the backend's packages:
   ```bash
   cd backend
   npm install
   ```
5. Start the server in dev mode (it restarts on every save):
   ```bash
   npm run dev
   ```
   You should see: `pocket-bank api listening on http://localhost:3000`

## Worked example — a `/ping` route

Here's the *mechanic* behind every endpoint: take a request, send back JSON. This one
just says "pong". Add it inside `src/index.ts`, just after `app.use(express.json())`:

```ts
app.get("/ping", (req, res) => {
  res.json({ message: "pong" });
});
```

`npm run dev` reloads automatically. Test it in another terminal:

```bash
curl http://localhost:3000/ping
# {"message":"pong"}
```

That's the whole shape of a backend endpoint: **a path, a function, a response.**

## 🎯 Your quest

Add a **`GET /health`** route that responds with exactly **`{ "status": "ok" }`**.

(Health checks are how the outside world asks your server *"are you alive?"* — you'll
reuse this exact route in Level 7 when you containerize the app.)

When it works, delete the throwaway `/ping` route.

## ✅ Done when

With your server running:

```bash
node checks/level-0.mjs
# ✅ Level 0 complete — /health is alive and well.
```

Then commit — the first entry in your story:

```bash
git add -A && git commit -m "Level 0: health check endpoint"
```

## 🆘 Stuck?

- **Hint 1** — the `/ping` example does almost exactly what the quest asks. What needs to change?
- **Hint 2** — the path is `/health`, and the JSON must match exactly: key `status`, value `ok`.
- **Hint 3** — if `curl` can't connect, your server isn't running. Is `npm run dev` still going in its terminal?
- **Search:** `express get route json response`
- **Still stuck?** Totally normal. Ask a human, or post the question wherever you get help — and describe *what you expected vs. what happened*. Getting unstuck by asking well is a real skill.

---

➡️ Next: [Level 1 — The Vault](./level-1-the-vault.md)
