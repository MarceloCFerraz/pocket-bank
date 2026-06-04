// Level 3 — Money Moves
// Backend running + at least one client seeded, then:  node checks/level-3.mjs
// Heads up: this makes a real credit transaction against your first client.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const data = await get("/data");
const client = data.clients?.[0];
if (!client) fail("No clients found — did Level 1's seed run?");
const id = client.id;

// 1. a credit moves the balance up by exactly the amount
const before = (await get(`/clients/${id}/statement`)).balance;
const credited = await post(`/clients/${id}/transactions`, {
  amount: 100, type: "credit", description: "check",
});
if (credited.status !== 200) fail(`Expected 200 on a valid credit, got ${credited.status}.`);
const after = (await get(`/clients/${id}/statement`)).balance;
if (after !== before + 100) fail(`Balance should have gone ${before} → ${before + 100}, but it's ${after}.`);

// 2. the statement shows the transaction, newest first
const statement = await get(`/clients/${id}/statement`);
const top = statement.recent_transactions?.[0];
if (!top || top.amount !== 100 || top.type !== "credit") {
  fail(`Newest transaction should be the 100 credit, got: ${JSON.stringify(top)}`);
}

// 3. unknown client → 404
const missing = await post(`/clients/999999999/transactions`, {
  amount: 100, type: "credit", description: "nope",
});
if (missing.status !== 404) fail(`A transaction for an unknown client should be 404, got ${missing.status}.`);

// 4. an over-limit debit → 422
const overLimit = await post(`/clients/${id}/transactions`, {
  amount: 1_000_000_000, type: "debit", description: "toomuch",
});
if (overLimit.status !== 422) fail(`An over-limit debit should be 422, got ${overLimit.status}.`);

console.log("✅ Level 3 complete — money moves, rules hold, statement reads true.");

async function get(path) {
  const res = await fetch(`${BASE}${path}`).catch(() => null);
  if (!res) fail(`Could not reach ${path}. Is the server running?`);
  if (res.status !== 200) fail(`Expected 200 from GET ${path}, got ${res.status}.`);
  return res.json();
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
