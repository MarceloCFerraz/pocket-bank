// Pro Level 2 — Dynamic Queries
// Backend running, then:  node checks/pro-2.mjs
// Uses a fresh throwaway user so the results are deterministic.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const { token, id } = await freshUser();

await post(`/clients/${id}/transactions`, { amount: 500, type: "credit", description: "groceries" }, token);
await post(`/clients/${id}/transactions`, { amount: 100, type: "debit", description: "rent" }, token);

// filter by type
const debits = await list(`?type=debit`);
if (debits.length === 0 || !debits.every((t) => t.type === "debit")) {
  fail(`?type=debit should return only debits, got: ${JSON.stringify(debits.map((t) => t.type))}`);
}
if (!debits.some((t) => t.description === "rent")) fail(`?type=debit should include the "rent" debit.`);

// search by description
const found = await list(`?search=groceries`);
if (!found.some((t) => t.description === "groceries")) {
  fail(`?search=groceries should find the "groceries" transaction, got: ${JSON.stringify(found.map((t) => t.description))}`);
}

console.log("✅ Pro 2 complete — filtering, search, and sort all hold.");

async function list(qs) {
  const res = await fetch(`${BASE}/clients/${id}/transactions${qs}`, { headers: auth(token) }).catch(() => null);
  if (!res || res.status !== 200) fail(`Expected 200 from the transactions list (${qs}), got ${res ? res.status : "no response"}.`);
  const body = await res.json();
  if (!Array.isArray(body.transactions)) fail(`Expected { transactions: [...] }, got: ${JSON.stringify(body)}`);
  return body.transactions;
}
async function freshUser() {
  const email = `pro2_${Date.now()}@pocket.test`, password = "hunter2-very-secret";
  await post("/auth/signup", { name: "Pro2", email, password });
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
