// Level 5 — Identity & Keys
// Backend running, then:  node checks/level-5.mjs
// Signs up two throwaway users to test login + ownership.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const stamp = Date.now();

// user A
const a = await signupAndLogin(`a_${stamp}@pocket.test`);
// user B
const b = await signupAndLogin(`b_${stamp}@pocket.test`);

// 1. a token is required
const noAuth = await fetch(`${BASE}/clients/${a.id}/statement`).catch(() => null);
if (!noAuth || noAuth.status !== 401) {
  fail(`Reading a statement with no token should be 401, got ${noAuth ? noAuth.status : "no response"}.`);
}

// 2. your own token works
const own = await fetch(`${BASE}/clients/${a.id}/statement`, { headers: auth(a.token) });
if (own.status !== 200) fail(`Reading your own statement with your token should be 200, got ${own.status}.`);

// 3. you cannot read someone else's
const other = await fetch(`${BASE}/clients/${a.id}/statement`, { headers: auth(b.token) });
if (other.status !== 403) {
  fail(`User B reading user A's statement should be 403, got ${other.status}. (Trust the token's id, not the URL.)`);
}

console.log("✅ Level 5 complete — identity works, and nobody reads anyone else's money.");

async function signupAndLogin(email) {
  const password = "hunter2-very-secret";
  const su = await post("/auth/signup", { name: "Test", email, password });
  if (![200, 201].includes(su.status)) fail(`signup should be 201, got ${su.status}.`);
  const li = await post("/auth/login", { email, password });
  if (li.status !== 200) fail(`login should be 200, got ${li.status}.`);
  const body = await li.json();
  if (!body.token || !body.client?.id) {
    fail(`login should return { token, client: { id } }, got: ${JSON.stringify(body)}`);
  }
  return { token: body.token, id: body.client.id };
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
