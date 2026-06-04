# Level 5 — Identity & Keys 🔑

> **Arc:** 🛠️ Make it work · **Unlocks:** real users — sign up, log in, and "only *your* money."

## Briefing

Right now anyone can move anyone's money — the API doesn't know *who's* asking. Time to
fix that. People will **sign up**, **log in**, and from then on every request carries
proof of who they are. This is the level where Pocket Bank stops being a demo.

## Concepts

**Authentication vs authorization** — *authentication* is "who are you?" (logging in);
*authorization* is "are you allowed to do this?" (next level). This level is mostly the first.

**Never store raw passwords.** You store a **hash** — a one-way scramble (use `bcrypt`).
At login you hash what they typed and compare. A leaked database still doesn't leak passwords.

**JWT (JSON Web Token)** — after a successful login the server hands back a signed token.
It's three parts: a header, a payload (who you are: id, role), and a **signature** made
with a secret only the server knows. The client sends it back on every request in an
`Authorization: Bearer <token>` header. The server verifies the signature — if it's
valid, it trusts the payload. No database lookup needed to know who's calling.

**Middleware** — a function that runs *before* your route handler. Your auth middleware
reads the token, verifies it, and attaches `req.user = { id, role }` (or rejects with `401`).

**Ownership** — a logged-in user may only touch *their own* account. The account id comes
from the **token**, not from whatever `:id` the URL asks for. Trusting the URL is how
people read each other's bank statements.

## Setup

Add two packages to the backend (`bcrypt`, `jsonwebtoken`) and a secret to your `.env`:

```
JWT_SECRET=change-me-to-a-long-random-string
```

(Generate a real one with `openssl rand -hex 32` — and never commit it.)

## Worked example — hashing and verifying

The mechanic, in isolation:

```ts
import bcrypt from "bcrypt";

const hash = await bcrypt.hash("hunter2", 10); // store this, never the password
const ok = await bcrypt.compare("hunter2", hash); // true at login
```

Signing and reading a token is the same shape: `jwt.sign({ id, role }, SECRET)` to make
one, `jwt.verify(token, SECRET)` to trust one. That's the whole toolkit — the quest is
wiring it into real routes.

## 🎯 Your quest

**Backend:**

1. **Migration:** add `email` (unique), `password_hash`, and `role` (default `'user'`) to
   `clients`.
2. **`POST /auth/signup`** `{ name, email, password }` → create a client (balance `0`, a
   starter `credit_limit`), store the *hashed* password, return `201`.
3. **`POST /auth/login`** `{ email, password }` → on success return
   `{ token, client: { id, name, role } }`; on bad credentials, `401`.
4. **Auth middleware** that verifies the `Bearer` token and sets `req.user`. Apply it to
   the `/clients/:id/...` routes, and enforce **ownership**: `req.user.id` must equal `:id`,
   else `403`. No token → `401`.

**Frontend:** a **signup** page and a **login** page. On login, store the token (and the
client) in `localStorage`, send the token on every API call, and gate the dashboard behind
being logged in. Show only the logged-in user's own statement.

## ✅ Done when

```bash
node checks/level-5.mjs
# ✅ Level 5 complete — identity works, and nobody reads anyone else's money.
```

The check signs up, logs in, confirms a token is required, and confirms one user **cannot**
read another's statement.

```bash
git add -A && git commit -m "Level 5: signup, login, JWT, and ownership"
```

## 🆘 Stuck?

- **Hint 1** — middleware is `(req, res, next) => { ... }`; call `next()` to continue or
  `res.status(401)...` to stop. Read the header with `req.headers.authorization`.
- **Hint 2** — `jwt.verify` throws on a bad/expired token — wrap it in try/catch and
  answer `401`.
- **Hint 3** — on the frontend, a small wrapper around `fetch` that adds the
  `Authorization` header (and reads the token from `localStorage`) saves you repeating it.
- **Hint 4** — keep the token payload tiny: `id` and `role`. Never put the password or
  anything secret in it — a JWT is *signed*, not *encrypted*; anyone can read the payload.
- **Search:** `bcrypt hash compare node`, `jsonwebtoken sign verify`, `express auth middleware bearer token`
- **Still stuck?** Get signup→login working and returning a token *first*; protect routes
  only once you can see a token coming back.

---

⬅️ Back: [Level 4 — Evolve the Schema](./level-4-evolve-the-schema.md) · ➡️ Next: [Level 6 — The Overseer](./level-6-the-overseer.md)
