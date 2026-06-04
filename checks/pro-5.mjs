// Pro Level 5 — Concurrency & the DB
// Backend running, then:  node checks/pro-5.mjs
// Fires many debits at the SAME account simultaneously. If your debit isn't atomic,
// updates get lost and the final balance comes out wrong. This passes only once it's fixed.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const { token, id } = await freshUser();

const HEADROOM = 1000; // credit first so the debits stay within limit
const DEBITS = 50; // concurrent 1-cent debits
await post(`/clients/${id}/transactions`, { amount: HEADROOM, type: "credit", description: "seed" }, token);

const start = (await statement()).balance;

// fire them all at once — this is what surfaces the race
await Promise.all(
  Array.from({ length: DEBITS }, () =>
    post(`/clients/${id}/transactions`, { amount: 1, type: "debit", description: "race" }, token),
  ),
);

const end = (await statement()).balance;
const expected = start - DEBITS;
if (end !== expected) {
  fail(
    `After ${DEBITS} concurrent 1-cent debits the balance should be ${expected}, but it's ${end}. ` +
      `That gap is lost updates — make the read-check-write atomic (transaction + FOR UPDATE, or a SQL function).`,
  );
}

console.log("✅ Pro 5 complete — concurrent debits land exactly right. No lost updates.");

async function statement() {
  const res = await fetch(`${BASE}/clients/${id}/statement`, { headers: auth(token) }).catch(() => null);
  if (!res || res.status !== 200) fail(`Expected 200 from the statement, got ${res ? res.status : "no response"}.`);
  return res.json();
}
async function freshUser() {
  const email = `pro5_${Date.now()}@pocket.test`, password = "hunter2-very-secret";
  await post("/auth/signup", { name: "Pro5", email, password });
  const body = await (await post("/auth/login", { email, password })).json();
  if (!body.token || !body.client?.id) fail("Could not sign up / log in — is Level 5 done?");
  return { token: body.token, id: body.client.id };
}
function auth(token) { return { authorization: `Bearer ${token}` }; }
async function post(path, body, token) {
  const headers = { "content-type": "application/json" };
  if (token) headers.authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) }).catch(() => null);
  if (!res) fail(`Could not reach ${path}. Is the server running?`);
  return res;
}
function fail(msg) { console.error("❌ " + msg); process.exit(1); }
