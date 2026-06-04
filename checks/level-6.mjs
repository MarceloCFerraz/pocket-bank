// Level 6 — The Overseer
// Backend running, then:  node checks/level-6.mjs
// Verifies normal users are refused. To also test the admin path, promote an account to
// role 'admin' and set ADMIN_EMAIL / ADMIN_PASSWORD before running.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const stamp = Date.now();

// a normal user
const email = `user_${stamp}@pocket.test`;
const password = "hunter2-very-secret";
await post("/auth/signup", { name: "Normal", email, password });
const login = await (await post("/auth/login", { email, password })).json();
const userToken = login.token;

// 1. no token → 401
const anon = await fetch(`${BASE}/admin/transactions`).catch(() => null);
if (!anon || anon.status !== 401) fail(`/admin/transactions with no token should be 401, got ${anon ? anon.status : "no response"}.`);

// 2. normal user → 403  (the property that actually matters)
const blocked = await fetch(`${BASE}/admin/transactions`, { headers: auth(userToken) });
if (blocked.status !== 403) fail(`A normal user hitting /admin/transactions should be 403, got ${blocked.status}.`);

// 3. optional: admin succeeds
if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
  const adminLogin = await (await post("/auth/login", {
    email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD,
  })).json();
  const res = await fetch(`${BASE}/admin/transactions`, { headers: auth(adminLogin.token) });
  if (res.status !== 200) fail(`Admin hitting /admin/transactions should be 200, got ${res.status}.`);
  const body = await res.json();
  if (!Array.isArray(body.transactions)) fail(`Admin endpoint should return { transactions: [...] }, got: ${JSON.stringify(body)}`);
  console.log("✅ Level 6 complete — admins see all; users are turned away.");
} else {
  console.log("✅ Level 6 complete — users are turned away (401/403).");
  console.log("   ↳ set ADMIN_EMAIL / ADMIN_PASSWORD to also verify the admin path.");
}

function auth(token) {
  return { authorization: `Bearer ${token}` };
}
async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
  if (!res) fail(`Could not reach ${path}. Is the server running?`);
  return res;
}
function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
